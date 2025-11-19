module.exports = {
  default: {
    require: [
        "hooks/world.ts", 
        "hooks/hooks.ts", 
        "src/steps/**/*.ts"
    ],
    requireModule: ['ts-node/register'],
    paths : [
        "src/feature/*.feature"
    ],
    format: ["progress", "html:cucumber-report.html"],
    formatOptions: {
      snippetInterface: "async-await"
    },
    publishQuiet:  true
  }
};
