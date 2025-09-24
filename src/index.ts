import type { ComponentResolver } from 'unplugin-vue-components'

export const CharismaUIResolver: ComponentResolver = (name) => {
    const components = [
        'ChButton',
        'ChInput',
        'ChCollapse',
        'ChDropdown',
        'ChForm',
        'ChIcon',
        'ChLink',
        'ChScrollbar',
        'ChSelect',
        'ChSwitch',
        'ChText',
        'ChTooltip',
        'ChMessage',
    ]

    if (components.includes(name)) {
        return {
            importName: name,
            path: `charisma-ui`,
        }
    }
}
