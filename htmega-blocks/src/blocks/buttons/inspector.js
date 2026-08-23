/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';
import {  
	SelectControl,
	ToggleControl,
	RangeControl
} from '@wordpress/components';

/**
 * Internal dependencies
 */
import {
	Alignment,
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

				<PanelBodySettings title={ __( "Settings", 'htmega-addons' ) } initialOpen={true}>
					<Alignment.InspectorControls
						label={__('Alignment', 'htmega-addons')}
						options="flex"
						value={attributes.alignment}
						onChange={(value) => setAttributes({alignment: value})}
					/>
					<ToggleControl
						label={ __('Full Width', 'htmega-addons') }
						checked={ attributes.fullWidth }
						onChange={ () => setAttributes({fullWidth: !attributes.fullWidth}) }
					/>
					<SelectControl
						label={__('Stack Break Point', 'htmega-addons')}
						value={attributes.stackBreakPoint}
						help={__('Note: Choose on what breakpoint the buttons will stack.', 'htmega-addons')}
						options={[
							{label: __("None",'htmega-addons'), value: ''},
							{label: __("Desktop",'htmega-addons'), value: "desktop"},
							{label: __("Tablet",'htmega-addons'), value: "tablet"},
							{label: __("Mobile",'htmega-addons'), value: "mobile"}
						]}
						onChange={(value) => setAttributes({stackBreakPoint: value})}
					/>
					<RangeControl
						label={ __( 'Gap Between Buttons', 'htmega-addons' ) }
						value={ attributes.gap }
						onChange={ ( newValue ) => setAttributes( { gap : newValue } ) }
						min={ 0 }
						step={ 1 }
						max={ 100 }
					/>
				</PanelBodySettings>

			</InspectorGeneralControls>

			<InspectorStyleControls>
				<PanelBodySettings initialOpen={ true }>
					<div className='htmega-inspector-style-info'>
						<p>For customizing button style, please select the individual button block.</p>
					</div>
				</PanelBodySettings>
			</InspectorStyleControls>

		</Fragment>
	);

}

export default Inspector;
