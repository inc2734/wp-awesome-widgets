import ServerSideRender from '@wordpress/server-side-render';

import { useBlockProps } from '@wordpress/block-editor';
import { Disabled } from '@wordpress/components';

import useWidgetInstanceId from '../use-widget-instance-id';

export default function ( { attributes, clientId } ) {
	useWidgetInstanceId( clientId );

	return (
		<div { ...useBlockProps() }>
			<Disabled>
				<ServerSideRender
					block="wp-awesome-widgets/profile-box"
					attributes={ attributes }
				/>
			</Disabled>
		</div>
	);
}
