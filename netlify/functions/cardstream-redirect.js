exports.handler = async (event) => {
  return {
    statusCode: 302,
    headers: {
      Location: "https://www.uktilingcourses.co.uk/thank-you"
    },
    body: ""
  };
};
