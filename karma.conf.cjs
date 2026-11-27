// ============================================================
// HikeShop - Configuracion de Karma + Jasmine
// - Jasmine: framework con el que se escriben las pruebas (describe/it/expect)
// - Karma: ejecuta las pruebas dentro de un navegador real (Chrome headless)
// - Webpack + Babel: transforman el JSX de React antes de enviarlo al navegador
// - babel-plugin-istanbul + karma-coverage: miden la cobertura de codigo
// Si Karma no encuentra Chrome, define la variable de entorno CHROME_BIN
// con la ruta del ejecutable de Chrome o Chromium.
// ============================================================

const webpack = require("webpack");

module.exports = function (config) {
    config.set({
        frameworks: ["jasmine", "webpack"],

        files: [
            { pattern: "tests/**/*.spec.@(js|jsx)", watched: false }
        ],

        preprocessors: {
            "tests/**/*.spec.@(js|jsx)": ["webpack"]
        },

        webpack: {
            mode: "development",
            devtool: "inline-source-map",
            resolve: { extensions: [".js", ".jsx"] },
            // Vite entrega import.meta.env; en las pruebas se define a mano (la API falsa responde en esta URL)
            plugins: [new webpack.DefinePlugin({ "import.meta.env.VITE_API_URL": JSON.stringify("http://api.prueba/api/v1") })],
            module: {
                rules: [
                    // Con "type": "module" Webpack exige la extension en cada import;
                    // Vite no la pide, asi que se desactiva esa exigencia
                    { test: /\.m?jsx?$/, resolve: { fullySpecified: false } },
                    {
                        test: /\.jsx?$/,
                        exclude: /node_modules/,
                        use: {
                            loader: "babel-loader",
                            options: {
                                presets: [
                                    ["@babel/preset-env", { targets: "last 2 Chrome versions" }],
                                    ["@babel/preset-react", { runtime: "automatic" }]
                                ],
                                // Instrumenta solo el codigo de src/ para medir la cobertura
                                plugins: [["istanbul", { include: ["src/**"], exclude: ["tests/**"] }]]
                            }
                        }
                    }
                ]
            }
        },

        reporters: ["spec", "coverage"],

        specReporter: {
            suppressSkipped: true,
            showSpecTiming: false
        },

        coverageReporter: {
            dir: "coverage",
            reporters: [
                { type: "html", subdir: "html" },
                { type: "lcovonly", subdir: ".", file: "lcov.info" },
                { type: "text-summary" },
                { type: "text", subdir: ".", file: "resumen.txt" }
            ],
            // La rubrica exige al menos 60% de cobertura: bajo eso la prueba falla
            check: {
                global: { statements: 60, branches: 60, functions: 60, lines: 60 }
            }
        },

        browsers: ["ChromeHeadlessSinSandbox"],
        customLaunchers: {
            ChromeHeadlessSinSandbox: {
                base: "ChromeHeadless",
                flags: ["--no-sandbox"]
            }
        },

        client: {
            jasmine: { random: false }
        },

        singleRun: true
    });
};
