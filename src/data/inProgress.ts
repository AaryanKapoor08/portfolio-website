/**
 * Planned features shown on the site with an "In progress" label.
 *
 * WHEN ONE IS REALLY FINISHED: change its `status` to 'done'.
 * The label disappears and `doneText` replaces `inProgressText`.
 * Check that `doneText` is true before you switch it.
 */
export type FeatureStatus = 'in-progress' | 'done';

export interface PlannedFeature {
  status: FeatureStatus;
  inProgressText: string;
  doneText: string;
}

export const plannedFeatures = {
  // Done = the local model runs inside whis.
  whisLocalModel: {
    status: 'in-progress',
    inProgressText:
      'A small local model, tuned with LoRA, to decide what each spoken command means. whis uses a hosted API for this today.',
    doneText: 'Uses a small local model, tuned with LoRA, to decide what each spoken command means.',
  },
  // Done = `npm view loopd` shows a version.
  loopdNpmPackage: {
    status: 'in-progress',
    inProgressText: 'An npm package, so loopd installs without the Rust toolchain.',
    doneText: 'Installs from npm, with no Rust toolchain needed.',
  },
  // Done = `npm view @loopd/sdk` shows a version.
  loopdSdk: {
    status: 'in-progress',
    inProgressText: 'Publishing the TypeScript SDK, so custom agent loops can report to loopd and follow its stop decisions.',
    doneText: 'Published a TypeScript SDK, so custom agent loops can report to loopd and follow its stop decisions.',
  },
} satisfies Record<string, PlannedFeature>;
