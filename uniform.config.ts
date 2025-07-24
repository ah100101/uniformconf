import { uniformConfig } from "@uniformdev/cli/config";

module.exports = uniformConfig({ preset: "all", overrides: {serializationConfig: { mode: 'mirror' }}, disableEntities: ['locale', 'workflow', 'dataType', 'contentType', 'componentPattern', 'compositionPattern', 'entryPattern', 'previewUrl', 'previewViewport', 'prompt', 'entry'] });
