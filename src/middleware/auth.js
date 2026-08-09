export function requireAuth(req, res, next) {
  if (req.session?.authenticated) return next();
  return res.status(401).json({ error: "Unauthorized" });
}

export function requireAdminPage(req, res, next) {
  if (req.session?.authenticated) return next();
  return res.redirect("/admin/login");
}
