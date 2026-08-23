/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment, memo } from '@wordpress/element';
import {
	ToggleControl,
	TextControl
} from '@wordpress/components';

/**
 * Internal dependencies
 */
import {
	InspectorTabsControl,
	InspectorGeneralControls,
	InspectorStyleControls,
	PanelBodySettings
} from "../../components";

/**
 * Inspector controls
 */
const Inspector = ({ attributes, setAttributes }) => {
	return (
		<Fragment>
			<InspectorTabsControl tabs={['general','styles']} />

			<InspectorGeneralControls>

				<PanelBodySettings title={ __( "Settings", 'htmega-addons' ) } initialOpen={ true }>
					<TextControl label="Title" value={attributes.title} onChange={(value) => setAttributes({title: value})} />
					<ToggleControl
						label={ __('Set as Active', 'htmega-addons') }
						checked={ attributes.open }
						onChange={ () => setAttributes( { open: !attributes.open } ) }
					/>
				</PanelBodySettings>

			</InspectorGeneralControls>

			<InspectorStyleControls>
				<PanelBodySettings initialOpen={ true }>
					<div className='htmega-inspector-style-info'>
						<p>For the styling options please select the Parent Block.</p>
					</div>
				</PanelBodySettings>
			</InspectorStyleControls>

		</Fragment>
	);

}

export default memo(Inspector);
