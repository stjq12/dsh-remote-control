/**
 * Compatibility helpers for DSH releases before and after the Connection
 * launch-token API change.
 *
 * Newer WebServer releases publish the authenticated entry URL through
 * `webserver/entry-url`; older releases expose the same credential through
 * `connection.authenticatedUrl`. The plugin keeps a single source of truth for
 * extracting the token and for choosing route admission.
 *
 * @module dsh-remote-control/lib/compat
 */

/**
 * Extract the process launch token from `webserver/entry-url` entries.
 *
 * The event's entries are normally objects with a `url`, but accepting plain
 * strings keeps this helper usable with older/custom WebServer compositions.
 * Only a non-empty `token` query value is returned.
 *
 * @param {unknown} entries - entries passed to `webserver/entry-url`.
 * @returns {string | undefined} launch token when one is present.
 */
export function launchTokenFromEntries(entries) {
  if (!Array.isArray(entries)) return undefined
  for (const entry of entries) {
    const raw = typeof entry === 'string' ? entry : entry?.url
    if (typeof raw !== 'string' || raw === '') continue
    try {
      const token = new URL(raw).searchParams.get('token')
      if (token !== null && token !== '') return token
    } catch {
      // An entry owned by another plugin may be relative or malformed; skip it.
    }
  }
  return undefined
}

/**
 * Add the admission policy this plugin owns to a WebServer route.
 *
 * The plugin authenticates its own routes with the page capability or the
 * owner Cookie. Newer WebServer versions default routes to `required`, which
 * would reject the desktop shell before that handler runs. `anonymous` leaves
 * source checks to WebServer/Connection and leaves identity to the handler.
 *
 * @param {object} route - WebServer route object.
 * @returns {object} route with an explicit admission policy.
 */
export function withPluginRouteAuth(route) {
  return route?.auth === undefined ? { ...route, auth: 'anonymous' } : route
}
