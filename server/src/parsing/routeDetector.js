const routePattern = /(router|app)\.(get|post|put|patch|delete)\s*\(\s*["'`]([^"'`]+)["'`]/g;

export const detectRoutes = (files) => {
  const routes = [];

  for (const file of files) {
    if (![".js", ".ts"].includes(file.extension)) continue;

    routePattern.lastIndex = 0;
    let match;
    while ((match = routePattern.exec(file.content)) !== null) {
      routes.push({
        method: match[2].toUpperCase(),
        path: match[3],
        file: file.path
      });
    }
  }

  return routes.slice(0, 100);
};
