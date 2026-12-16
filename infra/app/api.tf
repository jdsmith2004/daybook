/* ---------- the sync API: API Gateway checks the sign-in token, then one Lambda does the work ---------- */
/* the function's role is made by the bootstrap stack, with exactly what the function may do; a deploy can only hand it over */
data "aws_iam_role" "sync" {
  name = "daybook-app-sync"
}

resource "aws_cloudwatch_log_group" "sync" {
  name              = "/aws/lambda/daybook-sync"
  retention_in_days = 14
}

resource "aws_lambda_function" "sync" {
  function_name    = "daybook-sync"
  role             = data.aws_iam_role.sync.arn
  runtime          = "nodejs22.x"
  architectures    = ["arm64"]
  handler          = "index.handler"
  filename         = var.lambda_zip
  source_code_hash = filebase64sha256(var.lambda_zip)
  memory_size      = 256
  timeout          = 15
  environment {
    variables = {
      TABLE        = aws_dynamodb_table.records.name
      USER_POOL_ID = aws_cognito_user_pool.users.id
      # the name of the parameter that holds the Stripe restricted key, never the key (services/api/src/secrets.ts)
      STRIPE_KEY_PARAM = "/daybook/stripe-key"
      # Sign in with Apple (services/api apple-sign-in.ts): off until apple_sign_in. None of these is secret; the key (.p8)
      # is read from the parameter, which only the owner writes
      CLIENT_ID         = var.apple_sign_in ? aws_cognito_user_pool_client.app.id : ""
      APPLE_BUNDLE_ID   = var.apple_sign_in ? var.apple_bundle_id : ""
      APPLE_SERVICES_ID = var.apple_sign_in ? var.apple_services_id : ""
      APPLE_TEAM_ID     = var.apple_team_id
      APPLE_KEY_ID      = var.apple_key_id
      APPLE_KEY_PARAM   = "/daybook/apple-key"
      # the free gift's end (services/api promo.ts). Moved by the Free gift workflow (promo.yml) without a code change;
      # a Deploy reads the live value back first (deploy.yml), so it never puts the old one back
      PROMO_UNTIL                         = var.promo_until
      NODE_OPTIONS                        = "--enable-source-maps"
      AWS_NODEJS_CONNECTION_REUSE_ENABLED = "1"
    }
  }
  logging_config {
    log_format = "JSON"
    log_group  = aws_cloudwatch_log_group.sync.name
  }
}

/* the web app reaches the API through its own address (CloudFront sends /sync here), so no cross-origin access is needed;
   only a local development server, if one is listed, is allowed */
resource "aws_apigatewayv2_api" "api" {
  name          = "daybook-api"
  protocol_type = "HTTP"
  dynamic "cors_configuration" {
    for_each = length(var.dev_origins) > 0 ? [1] : []
    content {
      allow_origins = var.dev_origins
      allow_methods = ["GET", "POST", "DELETE", "OPTIONS"]
      allow_headers = ["authorization", "content-type"]
      max_age       = 3600
    }
  }
}

resource "aws_apigatewayv2_authorizer" "jwt" {
  api_id           = aws_apigatewayv2_api.api.id
  name             = "cognito"
  authorizer_type  = "JWT"
  identity_sources = ["$request.header.Authorization"]
  jwt_configuration {
    issuer   = "https://${aws_cognito_user_pool.users.endpoint}"
    audience = [aws_cognito_user_pool_client.app.id]
  }
}

resource "aws_apigatewayv2_integration" "sync" {
  api_id                 = aws_apigatewayv2_api.api.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.sync.invoke_arn
  payload_format_version = "2.0"
  timeout_milliseconds   = 15000
}

resource "aws_apigatewayv2_route" "sync" {
  for_each           = toset(["GET /sync", "POST /sync", "DELETE /sync"])
  api_id             = aws_apigatewayv2_api.api.id
  route_key          = each.value
  target             = "integrations/${aws_apigatewayv2_integration.sync.id}"
  authorization_type = "JWT"
  authorizer_id      = aws_apigatewayv2_authorizer.jwt.id
}

/* the one open door to the sync function: a web tip from a signed-out device (services/api/src/sync.ts). The function
   handles this route on its own, never reads a sign-in on it, and can only check a Stripe payment there */
resource "aws_apigatewayv2_route" "claim_open" {
  api_id    = aws_apigatewayv2_api.api.id
  route_key = "POST /sync/claim"
  target    = "integrations/${aws_apigatewayv2_integration.sync.id}"
}

/* the third open door: the free gift's window (services/api/src/promo.ts), the same answer for everyone; it reads nothing */
resource "aws_apigatewayv2_route" "promo_open" {
  api_id    = aws_apigatewayv2_api.api.id
  route_key = "GET /sync/promo"
  target    = "integrations/${aws_apigatewayv2_integration.sync.id}"
}

resource "aws_lambda_permission" "api_promo" {
  statement_id  = "api-gateway-promo"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.sync.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.api.execution_arn}/*/GET/sync/promo"
}

/* the second open door: Sign in with Apple (services/api/src/apple-sign-in.ts). Apple's signed token is the only proof;
   the function never reads a sign-in on it */
resource "aws_apigatewayv2_route" "apple_open" {
  count     = var.apple_sign_in ? 1 : 0
  api_id    = aws_apigatewayv2_api.api.id
  route_key = "POST /sync/apple"
  target    = "integrations/${aws_apigatewayv2_integration.sync.id}"
}

resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.api.id
  name        = "$default"
  auto_deploy = true
  # a ceiling on requests, so a runaway client (or anyone else) cannot run up a bill. High enough for a few hundred
  # people whose reminders open the app at the same minute; each person also has a daily write allowance (services/api)
  default_route_settings {
    throttling_burst_limit = 100
    throttling_rate_limit  = 50
  }
  # the pulse's open doors get a lower ceiling: a device sends one batch a day
  dynamic "route_settings" {
    for_each = var.pulse ? ["POST /pulse", "POST /pulse/feedback"] : []
    content {
      route_key              = route_settings.value
      throttling_burst_limit = 20
      throttling_rate_limit  = 10
    }
  }
  # what Daybook learns: a phone sends a batch every few hours
  dynamic "route_settings" {
    for_each = var.events ? ["POST /events"] : []
    content {
      route_key = route_settings.value
      # 10,000 people sending every few hours is about one a second; a flood stays cheap and cannot use up the day quickly
      throttling_burst_limit = 10
      throttling_rate_limit  = 5
    }
  }
  # the open tip door gets a low ceiling too: a person claims a tip once
  route_settings {
    route_key              = "POST /sync/claim"
    throttling_burst_limit = 10
    throttling_rate_limit  = 5
  }
  # the gift's window: each phone asks when the app opens
  route_settings {
    route_key              = "GET /sync/promo"
    throttling_burst_limit = 50
    throttling_rate_limit  = 20
  }
  # Sign in with Apple's door: a person signs in now and then
  dynamic "route_settings" {
    for_each = var.apple_sign_in ? ["POST /sync/apple"] : []
    content {
      route_key              = route_settings.value
      throttling_burst_limit = 10
      throttling_rate_limit  = 5
    }
  }
  depends_on = [aws_apigatewayv2_route.pulse_open, aws_apigatewayv2_route.events, aws_apigatewayv2_route.claim_open, aws_apigatewayv2_route.promo_open, aws_apigatewayv2_route.apple_open]
}

resource "aws_lambda_permission" "api" {
  statement_id  = "api-gateway"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.sync.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.api.execution_arn}/*/*/sync"
}

resource "aws_lambda_permission" "api_claim" {
  statement_id  = "api-gateway-claim"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.sync.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.api.execution_arn}/*/POST/sync/claim"
}

resource "aws_lambda_permission" "api_apple" {
  count         = var.apple_sign_in ? 1 : 0
  statement_id  = "api-gateway-apple"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.sync.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.api.execution_arn}/*/POST/sync/apple"
}
