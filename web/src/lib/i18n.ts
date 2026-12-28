import { appConfig, type AppLocale } from '#/app.config'

export { m } from '#/paraglide/messages'
export { getLocale, setLocale } from '#/paraglide/runtime'

/**
 * Maps an app locale to the BCP-47 tag used for `Intl` formatting (dates, numbers, etc).
 */
export function intlLocale(locale: string): string {
  if (locale === 'nb') return 'nb-NO'
  if (locale === 'en') return 'en-GB'
  return locale
}

/** Narrows an arbitrary string to a locale this app actually ships messages for. */
export function isAppLocale(value: string): value is AppLocale {
  return (appConfig.locales as readonly string[]).includes(value)
}
