# Twilio Voice JavaScript SDK Quickstart with NTS (TURN)

This project is a quickstart application for the Twilio Voice JavaScript SDK with added Network Traversal Service (NTS) functionality to force TURN-only WebRTC connections.

## Overview

This code is forked from [twilio-labs/function-templates/voice-javascript-sdk](https://github.com/twilio-labs/function-templates/tree/main/voice-javascript-sdk) and extends it with Twilio's NTS (Network Traversal Service) API integration. The implementation forces all WebRTC traffic through Twilio's TURN servers, preventing direct peer connections and local IP address exposure.

## Features

- **Voice Token Generation**: Serverless function to generate Twilio Voice access tokens
- **NTS Token Integration**: Generates ephemeral TURN credentials using Twilio's NTS API
- **TURN-Only Mode**: Configures WebRTC to exclusively use TURN relay servers (`iceTransportPolicy: 'relay'`)
- **Browser-Based Calling**: Make and receive calls directly from the browser
- **Audio Device Selection**: Choose speaker and ringtone devices
- **Volume Indicators**: Real-time input/output volume monitoring

## Prerequisites

- [Node.js](https://nodejs.org/) (v22 recommended)
- A Twilio account ([sign up here](https://www.twilio.com/try-twilio))
- Twilio CLI with Serverless plugin installed

## Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd turn-quickstart-voice-js-sdk
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory with the following:

```
ACCOUNT_SID=your_account_sid
AUTH_TOKEN=your_auth_token
API_KEY=your_api_key
API_SECRET=your_api_secret
TWIML_APPLICATION_SID=your_twiml_app_sid
```

You can find these values in your [Twilio Console](https://console.twilio.com).

### 4. Run locally

```bash
npm start
```

The application will be available at `http://localhost:3000`.

### 5. Deploy to Twilio

```bash
npm run deploy
```

## How It Works

### NTS Integration

The application uses two serverless functions:

1. **`voice-token.js`**: Generates a Voice access token for authenticating with the Twilio Voice SDK
2. **`nts-token.js`**: Generates ephemeral TURN credentials using [Twilio's NTS API](https://www.twilio.com/docs/stun-turn/api)

### TURN-Only Configuration

The client-side code in `assets/quickstart.js` configures the Twilio Device with:

```javascript
const rtcConfiguration = {
  iceServers: ntsCredentials.iceServers,
  iceTransportPolicy: 'relay', // Forces TURN-only
};

device = new Twilio.Device(accessToken, {
  rtcConfiguration: rtcConfiguration,
  // ... other options
});
```

This configuration prevents WebRTC from using direct connections or exposing local IP addresses through ICE candidates.

## Key Files

- **`functions/voice-token.js`**: Generates Twilio Voice access tokens
- **`functions/nts-token.js`**: Generates NTS credentials for TURN access
- **`assets/quickstart.js`**: Client-side application with NTS integration
- **`assets/index.html`**: Web interface for the voice client

## Documentation

- [Twilio Voice JavaScript SDK](https://www.twilio.com/docs/voice/sdks/javascript)
- [Twilio NTS API](https://www.twilio.com/docs/stun-turn/api)
- [RTCConfiguration Dictionary](https://developer.mozilla.org/en-US/docs/Web/API/RTCConfiguration)

## License

MIT

## Credits

Forked from [Twilio Labs Function Templates](https://github.com/twilio-labs/function-templates/tree/main/voice-javascript-sdk)
