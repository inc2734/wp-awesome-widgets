import { store as blockEditorStore } from '@wordpress/block-editor';
import { useRegistry } from '@wordpress/data';
import { useLayoutEffect } from '@wordpress/element';

const seenClientIdsByRegistry = new WeakMap();

export default function useWidgetInstanceId( clientId ) {
	const registry = useRegistry();

	useLayoutEffect( () => {
		const { getBlockAttributes, getBlockParents, wasBlockJustInserted } =
			registry.select( blockEditorStore );
		const attributes = getBlockAttributes( clientId );

		if ( ! attributes ) {
			return;
		}

		let seenClientIds = seenClientIdsByRegistry.get( registry );
		if ( ! seenClientIds ) {
			seenClientIds = new Set();
			seenClientIdsByRegistry.set( registry, seenClientIds );
		}

		// Moving an existing block into a new container can remount its edit component.
		if ( seenClientIds.has( clientId ) ) {
			return;
		}
		seenClientIds.add( clientId );

		if ( attributes.clientId === clientId ) {
			return;
		}

		// Duplicating a container marks the container as inserted.
		const inserted = [ clientId, ...getBlockParents( clientId ) ].some(
			( id ) => wasBlockJustInserted( id )
		);

		if ( ! inserted ) {
			return;
		}

		const {
			__unstableMarkNextChangeAsNotPersistent,
			updateBlockAttributes,
		} = registry.dispatch( blockEditorStore );

		registry.batch( () => {
			// Include the stored ID in the insertion's undo and redo history.
			__unstableMarkNextChangeAsNotPersistent();
			updateBlockAttributes( clientId, { clientId } );
		} );
	}, [ clientId, registry ] );
}
