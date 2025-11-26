exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: "Method Not Allowed",
    };
  }

  return {
    statusCode: 302,
    headers: {
      Location: "https://uktilingcourses.co.uk/thank-you" // Replace this with your actual URL
    },
    body: ""
  };
};
