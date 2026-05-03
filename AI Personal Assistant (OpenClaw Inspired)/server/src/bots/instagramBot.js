const { IgApiClient } = require("instagram-private-api");

const ig = new IgApiClient();

const login = async () => {
  ig.state.generateDevice(process.env.INSTA_USER);

  await ig.account.login(
    process.env.INSTA_USER,
    process.env.INSTA_PASS
  );

  console.log("✅ Instagram Logged In");
};

login();