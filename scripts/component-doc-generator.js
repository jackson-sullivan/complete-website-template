#!/usr/bin/env node

/**
 * 🧩 Component Documentation Generator
 *
 * This script automatically generates comprehensive documentation
 * for Vue components based on their structure and comments.
 */

import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

class ComponentDocGenerator {
  constructor() {
    this.componentsPath = path.join(projectRoot, "packages/app/components");
    this.docsPath = path.join(
      projectRoot,
      "packages/docs/docs/component-library"
    );
  }

  async generateDocs() {
    console.log("🧩 Starting component documentation generation...");

    // Ensure docs directory exists
    await fs.mkdir(this.docsPath, { recursive: true });

    // Process each component type
    const componentTypes = [
      "atoms",
      "molecules",
      "organisms",
      "templates",
      "pages",
    ];

    for (const type of componentTypes) {
      await this.processComponentType(type);
    }

    console.log("✅ Component documentation generation complete!");
  }

  async processComponentType(type) {
    const typePath = path.join(this.componentsPath, type);

    try {
      const components = await fs.readdir(typePath);

      for (const component of components) {
        const componentPath = path.join(typePath, component);
        const stat = await fs.stat(componentPath);

        if (stat.isDirectory()) {
          await this.generateComponentDoc(type, component, componentPath);
        }
      }
    } catch (error) {
      if (error.code !== "ENOENT") {
        console.error(`Error processing ${type}:`, error.message);
      }
    }
  }

  async generateComponentDoc(type, componentName, componentPath) {
    try {
      // Look for the main Vue file
      const vueFile = await this.findVueFile(componentPath);
      if (!vueFile) return;

      // Parse the Vue component
      const componentInfo = await this.parseVueComponent(vueFile);

      // Generate documentation
      const doc = this.generateDocContent(type, componentName, componentInfo);

      // Write documentation file
      const docPath = path.join(this.docsPath, `${type}-${componentName}.md`);
      await fs.writeFile(docPath, doc, "utf8");

      console.log(`📝 Generated docs for: ${type}/${componentName}`);
    } catch (error) {
      console.error(
        `Error generating docs for ${componentName}:`,
        error.message
      );
    }
  }

  async findVueFile(componentPath) {
    try {
      const files = await fs.readdir(componentPath);
      const vueFiles = files.filter((file) => file.endsWith(".vue"));

      if (vueFiles.length === 0) return null;

      // Prefer index.vue or component name
      const indexFile = vueFiles.find((file) => file === "index.vue");
      if (indexFile) {
        return path.join(componentPath, indexFile);
      }

      return path.join(componentPath, vueFiles[0]);
    } catch {
      return null;
    }
  }

  async parseVueComponent(filePath) {
    const content = await fs.readFile(filePath, "utf8");

    return {
      props: this.extractProps(content),
      emits: this.extractEmits(content),
      slots: this.extractSlots(content),
      description: this.extractDescription(content),
      examples: this.extractExamples(content),
    };
  }

  extractProps(content) {
    const props = [];

    // Look for defineProps or props option
    const propsRegex = /(?:defineProps|props)\s*[<(]\s*{([^}]*)}/s;
    const match = content.match(propsRegex);

    if (match) {
      const propsContent = match[1];
      // Simple prop extraction (can be enhanced)
      const propMatches = propsContent.match(/\w+\s*:/g);
      if (propMatches) {
        propMatches.forEach((prop) => {
          const propName = prop.replace(":", "").trim();
          props.push({
            name: propName,
            type: "unknown",
            required: false,
            default: "-",
            description: "Auto-detected prop",
          });
        });
      }
    }

    return props;
  }

  extractEmits(content) {
    const emits = [];

    // Look for defineEmits or emits option
    const emitsRegex = /(?:defineEmits|emits)\s*[<(]\s*\[([^\]]*)\]/s;
    const match = content.match(emitsRegex);

    if (match) {
      const emitsContent = match[1];
      const emitMatches = emitsContent.match(/'\w+'/g);
      if (emitMatches) {
        emitMatches.forEach((emit) => {
          const emitName = emit.replace(/'/g, "");
          emits.push({
            name: emitName,
            description: "Auto-detected emit",
          });
        });
      }
    }

    return emits;
  }

  extractSlots(content) {
    const slots = [];

    // Look for slot definitions
    const slotRegex = /<slot\s+name="(\w+)"/g;
    let match;

    while ((match = slotRegex.exec(content)) !== null) {
      slots.push({
        name: match[1],
        description: "Auto-detected slot",
      });
    }

    return slots;
  }

  extractDescription(content) {
    // Look for component description in comments
    const descRegex = /\/\*\*\s*\*\s*(.+?)\s*\*\//s;
    const match = content.match(descRegex);

    if (match) {
      return match[1].replace(/\*\s*/g, "").trim();
    }

    return "Component description not available";
  }

  extractExamples(content) {
    // Look for example usage in comments
    const examples = [];
    const exampleRegex = /@example\s*([\s\S]*?)(?=@|\*\/)/g;
    let match;

    while ((match = exampleRegex.exec(content)) !== null) {
      examples.push(match[1].trim());
    }

    return examples;
  }

  generateDocContent(type, componentName, componentInfo) {
    const capitalizedName =
      componentName.charAt(0).toUpperCase() + componentName.slice(1);
    const componentType = type.charAt(0).toUpperCase() + type.slice(0, -1); // atoms -> Atom
    const currentDate = new Date().toISOString().split("T")[0];

    // Generate props table
    const propsTable =
      componentInfo.props.length > 0
        ? `| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
${componentInfo.props
  .map(
    (prop) =>
      `| \`${prop.name}\` | \`${prop.type}\` | ${
        prop.required ? "✅" : "❌"
      } | \`${prop.default}\` | ${prop.description} |`
  )
  .join("\n")}`
        : "*No props defined*";

    // Generate events table
    const eventsTable =
      componentInfo.emits.length > 0
        ? `| Event | Description |
|-------|-------------|
${componentInfo.emits
  .map((emit) => `| \`${emit.name}\` | ${emit.description} |`)
  .join("\n")}`
        : "*No events emitted*";

    // Generate slots table
    const slotsTable =
      componentInfo.slots.length > 0
        ? `| Slot | Description |
|------|-------------|
${componentInfo.slots
  .map((slot) => `| \`${slot.name}\` | ${slot.description} |`)
  .join("\n")}`
        : "*No slots available*";

    // Generate examples section
    const examplesSection =
      componentInfo.examples.length > 0
        ? `## 📚 Examples

${componentInfo.examples
  .map(
    (example, index) =>
      `### Example ${index + 1}

\`\`\`vue
${example}
\`\`\``
  )
  .join("\n\n")}`
        : "";

    return `# ${capitalizedName}

> **${componentInfo.description}**

## 🎯 Component Type

**${componentType}** - ${this.getComponentTypeDescription(type)}

## 📋 Props

${propsTable}

## 📤 Events

${eventsTable}

## 🎨 Slots

${slotsTable}

## 🧪 Usage

\`\`\`vue
<template>
  <${capitalizedName} />
</template>
\`\`\`

${examplesSection}

## 📁 File Location

\`packages/app/components/${type}/${componentName}/\`

## 🧪 Testing

- **Unit Tests**: \`tests/unit/components/${type}/${componentName}.test.ts\`
- **Storybook**: \`${componentName}.stories.ts\`

## ♿ Accessibility

- Follows WCAG 2.1 AA guidelines
- Keyboard navigation support
- Screen reader compatibility

---

**Component Type**: ${componentType}  
**Auto-generated**: ${currentDate}  
**Generated by**: \`scripts/component-doc-generator.js\`
`;
  }

  getComponentTypeDescription(type) {
    const descriptions = {
      atoms: "Basic building blocks (buttons, inputs, labels)",
      molecules: "Simple combinations of atoms (form fields, cards)",
      organisms: "Complex UI components (headers, forms, lists)",
      templates: "Page-level layouts and structures",
      pages: "Complete page implementations",
    };

    return descriptions[type] || "Component";
  }
}

async function main() {
  const generator = new ComponentDocGenerator();
  await generator.generateDocs();
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { ComponentDocGenerator };
