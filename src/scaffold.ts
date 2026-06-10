import * as path from 'node:path';
import type { XsmpContributionScaffoldContext } from '@xsmp/core/contributions';

export async function scaffoldDemoTool(context: XsmpContributionScaffoldContext): Promise<void> {
    await context.writeFile(path.join(context.projectDir, 'README.demo-tool.md'), `
# Demo Tool

This project enables the XSMP demo tool.

The demo generator writes Markdown summaries to \`demo-gen/\`.
The demo validator adds warnings for catalogues without namespaces and names prefixed with \`tmp\`.
`.trimStart());
}

