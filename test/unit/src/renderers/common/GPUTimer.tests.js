import GPUTimer from '../../../../../src/renderers/common/GPUTimer.js';

export default QUnit.module( 'Renderers', () => {

	QUnit.module( 'Common', () => {

		QUnit.module( 'GPUTimer', () => {

			QUnit.test( 'each pending readback keeps its own result', async ( assert ) => {

				const complete = [];
				const backend = {
					beginTimer: () => complete.length,
					endTimer: ( handle ) => new Promise( ( resolve ) => { complete[ handle ] = resolve; } )
				};
				const timer = new GPUTimer( { _initialized: true, backend } );

				timer.begin();
				const first = timer.end();
				timer.begin();
				const second = timer.end();

				const empty = { start: null, end: null, delta: 0 };
				complete[ 1 ]( empty );
				complete[ 0 ]( null );
				assert.deepEqual( await Promise.all( [ first, second ] ), [ null, empty ], 'Unsupported and empty results stay distinct even when the later readback finishes first' );

			} );

		} );

	} );

} );
