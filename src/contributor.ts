import { DemoGenerator } from './generator.js';
import { scaffoldDemoTool } from './scaffold.js';
import { registerDemoValidation } from './validator.js';
import type { XsmpContributionRegistrationApi } from '@xsmp/core/contributions';

export function registerContribution(api: XsmpContributionRegistrationApi): void {
    api.setWizardMetadata({
        label: 'Demo Tool',
        description: 'Demonstrates a custom XSMP generator and validator.',
    });
    api.setScaffolder(scaffoldDemoTool);
    api.addGenerator(services => new DemoGenerator(services));
    api.addValidation('xsmpcat', registerDemoValidation);
}

