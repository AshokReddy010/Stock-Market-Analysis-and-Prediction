# Changelog

## 2.0.0 (23 December 2026)

- Front end moved from Create React App (react-scripts 3, no longer maintained) to Vite 6 on Node 22; environment
  variable `REACT_APP_API_URL` is now `VITE_API_URL`. React Router 7.18.8 and axios 1.23 clear the remaining
  advisories, and `npm audit` reports none.
- Front-end tests with Vitest: the home page, the sign-in page, and a signed-out visitor sent from the dashboard to
  sign in.
- The full API dependency set (with TensorFlow) regenerated on current, patched versions; the LSTM forecast and
  every API test were checked against it.
- Dependency audits for both API sets and the web app, CodeQL for Python and JavaScript, weekly Dependabot
  updates and a security policy.
- The page title and app manifest name the project instead of the Create React App defaults.

## 1.2.0 (22 December 2026)

- python-jose replaced by PyJWT; FastAPI 0.168 and patched API dependencies.

## 1.1.0 (October 2026)

- The API hardened and tested: secrets from the environment, safer accounts, direct calls instead of HTTP calls to
  itself, ruff and pytest in CI, Docker images for both parts.

## 1.0.0 (April 2025)

- Stock analysis web app: FastAPI back end and React front end with live quotes, linear, ARIMA and LSTM forecasts,
  news sentiment with a buy, hold or sell signal, a currency converter and an admin panel.
