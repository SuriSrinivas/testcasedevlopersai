const hasPackageDependency = (packageJson, dependencyName) => {
  const dependencies = {
    ...packageJson.dependencies,
    ...packageJson.devDependencies
  };
  return Boolean(dependencies?.[dependencyName]);
};

export const detectTechnologies = (files) => {
  const technologies = new Set();
  const packageFiles = files.filter((file) => file.name === "package.json");

  for (const file of files) {
    if ([".ts", ".tsx"].includes(file.extension)) technologies.add("TypeScript");
    if ([".js", ".jsx"].includes(file.extension)) technologies.add("JavaScript");
    if (file.path.includes("mongoose") || file.content.includes("mongoose.Schema")) technologies.add("MongoDB");
  }

  for (const file of packageFiles) {
    try {
      const packageJson = JSON.parse(file.content);
      if (hasPackageDependency(packageJson, "react")) technologies.add("React");
      if (hasPackageDependency(packageJson, "vite")) technologies.add("Vite");
      if (hasPackageDependency(packageJson, "express")) technologies.add("Express.js");
      if (hasPackageDependency(packageJson, "mongoose")) technologies.add("Mongoose");
      if (hasPackageDependency(packageJson, "mongodb")) technologies.add("MongoDB");
      if (hasPackageDependency(packageJson, "typescript")) technologies.add("TypeScript");
      if (packageJson.scripts?.start || packageJson.scripts?.dev) technologies.add("Node.js");
    } catch {
      technologies.add("JavaScript");
    }
  }

  return Array.from(technologies).sort();
};

export const detectFrameworks = (technologies) => ({
  frontendFramework: technologies.includes("React") ? "React" : "Unknown",
  backendFramework: technologies.includes("Express.js") ? "Express.js" : technologies.includes("Node.js") ? "Node.js" : "Unknown"
});
