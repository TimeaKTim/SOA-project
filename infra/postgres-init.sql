-- Database-per-service: each microservice owns its own database and never reads another's.
CREATE DATABASE auth;
CREATE DATABASE catalog;
CREATE DATABASE booking;
CREATE DATABASE notification;
CREATE DATABASE analytics;
