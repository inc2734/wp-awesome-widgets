import ServerSideRender from '@wordpress/server-side-render';

import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { Disabled, PanelBody, TextareaControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import useWidgetInstanceId from '../use-widget-instance-id';

export default function ( { setAttributes, attributes, clientId } ) {
	const { description } = attributes;

	useWidgetInstanceId( clientId );

	const onChangeDescription = ( value ) =>
		setAttributes( {
			description: value,
		} );

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __(
						'Block Settings',
						'inc2734-wp-awesome-widgets'
					) }
				>
					<TextareaControl
						__nextHasNoMarginBottom
						label={ __(
							'Site description',
							'inc2734-wp-awesome-widgets'
						) }
						help={ __(
							'HTML use allowed.',
							'inc2734-wp-awesome-widgets'
						) }
						value={ description }
						onChange={ onChangeDescription }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...useBlockProps() }>
				<Disabled>
					<ServerSideRender
						block="wp-awesome-widgets/site-branding"
						attributes={ attributes }
					/>
				</Disabled>
			</div>
		</>
	);
}
