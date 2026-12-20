// @ts-expect-error The package must not accept arbitrary CSS paths.
import '@letenkov/ai-business-ui/themes/unknown.css'
import type { ButtonProps, NavigationProps } from '@letenkov/ai-business-ui'

// @ts-expect-error The active item must belong to the menu.
const wrong: NavigationProps<'home'>['activeId'] = 'elsewhere'
// @ts-expect-error App-specific variants do not belong to Button.
const variant: ButtonProps['variant'] = 'custom'
