import { MESH_MODELS } from "./models";

export const IMAGE_TASKS = {
  amazon: {
    endpoint: "edits",
    operation: "edit",
    model: MESH_MODELS.IMAGEN_4,
  },

  enhancement: {
    endpoint: "edits",
    operation: "edit",
    model: MESH_MODELS.IMAGEN_4,
  },

  lifestyle: {
    endpoint: "generations",
    model: MESH_MODELS.FLUX_PRO,
  },

  removeBackground: {
    endpoint: "edits",
    operation: "remove_background",
    model: MESH_MODELS.BRIA,
  },

  infographic: {
    endpoint: "generations",
    model: MESH_MODELS.GPT_IMAGE,
  },
} as const;