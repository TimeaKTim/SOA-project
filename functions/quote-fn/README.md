# quote-fn (FaaS)

A stateless AWS Lambda function that prices a job: labour, a weekend surcharge (+25%), an urgent surcharge (+50%), a call-out fee and 19% VAT.

## Local (docker compose)

The container uses the official `public.ecr.aws/lambda/nodejs:20` image. booking-service invokes it through the standard Lambda invoke API:

```bash
curl -s -XPOST http://localhost:9000/2015-03-31/functions/function/invocations \
  -d '{"hourlyRate":80,"hours":3,"scheduledFor":"2026-12-12","urgent":true}'
```

(Port 9000 is published only for this demo. Inside the network the URL is `http://quote-fn:8080/...`.)

## Deploy to AWS Lambda

```bash
zip quote-fn.zip index.mjs
aws lambda create-function --function-name mesteri-quote \
  --runtime nodejs20.x --handler index.handler --zip-file fileb://quote-fn.zip \
  --role arn:aws:iam::<account>:role/<lambda-exec-role>
```

To use the deployed function, point `QUOTE_FN_URL` in booking-service at a Lambda Function URL. The handler accepts both direct-invoke payloads and HTTP events, where the JSON arrives in `event.body`.
