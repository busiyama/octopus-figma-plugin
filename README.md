# Octopus Figma Plugin

A Figma plugin for importing Octopus project structures into Figma as editable wireframes and sitemaps.

## What it does

- Connects to an Octopus project URL from inside Figma
- Scans available pages and lets you choose which ones to import
- Generates Figma frames with labels, connectors, and wireframe previews
- Supports light, dark, and blueprint themes

## How to use

1. Open the plugin in Figma.
2. Paste an Octopus project URL.
3. Scan the project and choose the pages you want to import.
4. Import either wireframes or a sitemap into your Figma document.

## Project files

- manifest.json — Figma plugin configuration
- plugin.mjs — main plugin logic and Figma integration
- ui.html — plugin popup UI

## Development

This plugin can be loaded locally in Figma via the development plugin flow by importing the project folder as a local plugin.
