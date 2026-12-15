/**
 * Component meta information derived from the file structure of "src", i.e.:
 * "src/elements/Button/Button.js" and "src/elements/List/ListItem.js".
 */
const componentsContext = {
  keys: () =>
    Object.keys(
      import.meta.glob('../../src/{addons,collections,elements,modules,views}/*/[A-Z]*.js'),
    ).map((key) => key.replace('../../src', '.')),
}

const getComponentInfo = (key) => {
  const [, type, dirname, filenameWithoutExt] = key.match(/^\.\/(\w+)\/(\w+)\/(\w+)\.js$/)

  const displayName = filenameWithoutExt
  const isParent = filenameWithoutExt === dirname
  const isChild = !isParent
  const parentDisplayName = isParent ? null : dirname
  // "Field" for "FormField" since it is accessed as "Form.Field" in the API
  const subcomponentName = isParent ? null : displayName.replace(parentDisplayName, '')

  return {
    apiPath: isChild ? `${parentDisplayName}.${subcomponentName}` : displayName,
    // example, the "button" in class="ui button"
    componentClassName: (isChild
      ? subcomponentName.replace(/Group$/, `${parentDisplayName}s`)
      : displayName
    ).toLowerCase(),
    displayName,
    filenameWithoutExt,
    isChild,
    isParent,
    parentDisplayName,
    repoPath: `src${key.slice(1)}`,
    subcomponentName,
    type: type.replace(/s$/, ''),
  }
}

const componentInfo = {
  byDisplayName: {},
}

componentsContext.keys().forEach((key) => {
  const info = getComponentInfo(key)

  componentInfo.byDisplayName[info.displayName] = info
})

export default componentInfo
