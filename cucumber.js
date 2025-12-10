module.exports = {
  default: {
    require: [
      "src/**/*.ts"

    ],
    paths: ["features/**/*.feature"],
    requireModule: ["ts-node/register"]
  }
};

