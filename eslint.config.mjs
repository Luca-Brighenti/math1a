import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypeScript,
  prettier,
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "coverage/**",
      "content/raw/**"
    ]
  }
];

export default eslintConfig;
