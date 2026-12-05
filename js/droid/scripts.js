/* Lista skryptów silnika KapiDroid (CappyCoder Android ze studio/ + poprawki) – wspólna dla aplikacji, testów i weryfikacji treści. */
window.KD_FILES = ['core/util', 'i18n/pl', 'i18n/en', 'core/i18n', 'core/theme', 'core/devices', 'project/projectStore', 'project/templateSources', 'project/templates', 'project/project', 'project/layoutXml',
  'widgets/renderer', 'widgets/views', 'widgets/registry', 'emulator/kotlinParser', 'emulator/kotlinInterpreter', 'emulator/kotlinStdlib', 'emulator/kotlinStdlibExtra', 'emulator/kotlinAsync', 'emulator/androidRuntime', 'emulator/emulator', 'emulator/systemApps'];
window.KD_OWN = ['kfix', 'kext', 'ksql', 'kmedia', 'knet', 'ksys', 'j2k', 'droid'];
window.KD_SCRIPTS = function (base) {
  for (const s of window.KD_FILES) document.write('<script src="' + base + 'studio/js/' + s + '.js"><\/script>');
  for (const s of window.KD_OWN) document.write('<script src="' + base + 'js/droid/' + s + '.js"><\/script>');
};
