/**
 *  NTS Token
 *
 *  This Function generates Network Traversal Service (NTS) tokens for accessing Twilio's TURN servers.
 *  These ephemeral credentials are used to configure WebRTC clients to use Twilio's TURN infrastructure.
 */

exports.handler = async function (context, event, callback) {
  const client = context.getTwilioClient();

  try {
    // Create a new NTS token using Twilio's API
    const token = await client.tokens.create();

    const response = new Twilio.Response();

    /*
     * Uncomment these lines for CORS support
     * response.appendHeader('Access-Control-Allow-Origin', '*');
     * response.appendHeader('Access-Control-Allow-Methods', 'GET');
     * response.appendHeader('Access-Control-Allow-Headers', 'Content-Type');
     */

    response.appendHeader('Content-Type', 'application/json');
    response.setBody({
      username: token.username,
      password: token.password,
      ttl: token.ttl,
      iceServers: token.iceServers,
    });

    callback(null, response);
  } catch (error) {
    console.error('Error creating NTS token:', error);
    callback(error);
  }
};
