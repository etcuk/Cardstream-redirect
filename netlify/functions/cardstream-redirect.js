exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: "Method Not Allowed",
    };
  }

  // Optional: log POST data
  console.log("Cardstream POST received:", event.body);

  // Redirect browser to Webflow success page
  return {
    statusCode: 302,
    headers: {
      Location: "https://uktilingcourses.co.uk/thank-you" // Replace this with your actual URL
    },
    body: ""
  };
};
