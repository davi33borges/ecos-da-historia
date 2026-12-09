import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Necessário para WebGL (Three.js) renderizar no Chrome headless no Windows
Config.setChromiumOpenGlRenderer("angle");
