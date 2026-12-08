# Official AWS Lambda base image. It ships the Runtime Interface Emulator, so the
# function is invokable locally through the real Lambda invoke API on port 8080.
FROM public.ecr.aws/lambda/nodejs:20
COPY index.mjs ${LAMBDA_TASK_ROOT}/
CMD ["index.handler"]
