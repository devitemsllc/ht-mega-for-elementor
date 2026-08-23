/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';
import {  
	TextControl, 
	SelectControl,
	ToggleControl,
	RangeControl,
	BaseControl
} from '@wordpress/components';

/**
 * Internal dependencies
 */
import blockJson from './block.json'; 
import {
	InspectorTabsControl,
	InspectorGeneralControls,
	InspectorStyleControls,
	PanelBodySettings,
	DimensionsControl,
	TabsControl,
	TabsContent,
	PopoverControl,
	BorderControl,
	ColorControl,
	ShadowControl,
	IconControl

} from "../../components";

/**
 * Inspector controls
 */
const Inspector = ({ attributes, setAttributes }) => {
	const defaults = blockJson?.attributes;

	return (
		<Fragment>
			<InspectorTabsControl tabs={['general','styles']} />

			<InspectorGeneralControls>

				<PanelBodySettings title={ __( "Settings", 'htmega-addons' ) } initialOpen={true}>
					<TextControl
						label={ __('Label', 'htmega-addons') }
						value={ attributes.label }
						onChange={ ( label ) => setAttributes({label: label}) }
					/>
					<BaseControl className='htmega-link-control'>
						<PopoverControl icon='admin-links' iconSize={16} label={ __('Link', 'htmega-addons') } alt={ __('Link Options', 'htmega-addons') }>
							<ToggleControl
								label={ __('Open in new Tab', 'htmega-addons') }
								checked={ attributes.newTab }
								onChange={ () => setAttributes({newTab: !attributes.newTab}) }
							/>
							<ToggleControl
								label={ __('Add no follow', 'htmega-addons') }
								checked={ attributes.noFollow }
								onChange={ () => setAttributes({noFollow: !attributes.noFollow}) }
							/>
						</PopoverControl>
						<TextControl
							value={ attributes.link }
							placeholder={ __('https://your-site.com', 'htmega-addons') }
							onChange={ ( link ) => setAttributes({ link: link }) }
						/>
					</BaseControl>
					<IconControl
						label={__('Icon','htmega-addons') }
						onReset={() => setAttributes({icon: ''})}
						value={attributes?.icon}
						onChange={(icon) => setAttributes({icon})}
					/>
					<SelectControl
						label={__('Icon Position', 'htmega-addons')}
						value={attributes.iconPosition}
						options={[
							{label: __("Default",'htmega-addons'), value: ''},
							{label: __("Left",'htmega-addons'), value: "left"},
							{label: __("Right",'htmega-addons'), value: "right"},
						]}
						onChange={(value) => setAttributes({iconPosition: value})}
					/>
					<RangeControl
						label={ __( 'Icon Spacing', 'htmega-addons' ) }
						value={ attributes.iconSpacing }
						onChange={ ( newValue ) => setAttributes( { iconSpacing : newValue } ) }
						min={ 0 }
						step={ 1 }
						max={ 100 }
					/>
					<SelectControl
						label={__('Style', 'htmega-addons')}
						value={attributes.style}
						options={[
							{label: __("Style One",'htmega-addons'), value: 1},
							{label: __("Style Two",'htmega-addons'), value: 2},
							{label: __("Style Three",'htmega-addons'), value: 3},
							{label: __("Style Four",'htmega-addons'), value: 4},
							{label: __("Style Five",'htmega-addons'), value: 5},
						]}
						onChange={(value) => setAttributes({style: value})}
					/>
					<SelectControl
						label={__('Size', 'htmega-addons')}
						value={attributes.size}
						options={[
							{label: __("Default",'htmega-addons'), value: ''},
							{label: __("Small",'htmega-addons'), value: "small"},
							{label: __("Medium",'htmega-addons'), value: "medium"},
							{label: __("Large",'htmega-addons'), value: "large"}
						]}
						onChange={(value) => setAttributes({size: value})}
					/>
					<SelectControl
						label={__('Hover Effect', 'htmega-addons')}
						value={attributes.effect}
						options={[
							{label: __("Default",'htmega-addons'), value: ""},
							{label: __("Effect 1",'htmega-addons'), value: "effect-1"},
							{label: __("Effect 2",'htmega-addons'), value: "effect-2"},
							{label: __("Effect 3",'htmega-addons'), value: "effect-3"},
							{label: __("Effect 4",'htmega-addons'), value: "effect-4"},
							{label: __("Effect 5",'htmega-addons'), value: "effect-5"},
							{label: __("Effect 6",'htmega-addons'), value: "effect-6"},
							{label: __("Effect 7",'htmega-addons'), value: "effect-7"},
							{label: __("Effect 8",'htmega-addons'), value: "effect-8"},
							{label: __("Effect 9",'htmega-addons'), value: "effect-9"},
							{label: __("Effect 10",'htmega-addons'), value: "effect-10"},
							{label: __("Effect 11",'htmega-addons'), value: "effect-11"},
							{label: __("Effect 12",'htmega-addons'), value: "effect-12"},
							{label: __("Effect 13",'htmega-addons'), value: "effect-13"},
							{label: __("Effect 14",'htmega-addons'), value: "effect-14"},
							{label: __("Effect 15",'htmega-addons'), value: "effect-15"},
						]}
						onChange={(value) => setAttributes({effect: value})}
					/>
				</PanelBodySettings>

			</InspectorGeneralControls>

			<InspectorStyleControls>
				<PanelBodySettings title={__('Button', 'htmega-addons')} initialOpen={ true }>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.fontSize }
							onChange={ ( size ) => setAttributes( { fontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.fontWeight}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("100",'htmega-addons'), value: 100},
								{label: __("200",'htmega-addons'), value: 200},
								{label: __("300",'htmega-addons'), value: 300},
								{label: __("400",'htmega-addons'), value: 400},
								{label: __("500",'htmega-addons'), value: 500},
								{label: __("600",'htmega-addons'), value: 600},
								{label: __("700",'htmega-addons'), value: 700},
								{label: __("800",'htmega-addons'), value: 800},
								{label: __("900",'htmega-addons'), value: 900},
							]}
							onChange={(value) => setAttributes({ fontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.fontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ fontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.fontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ fontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.fontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ fontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.fontLineHeight }
							onChange={ ( height ) => setAttributes( { fontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.fontLetterSpacing }
							onChange={ ( space ) => setAttributes( { fontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<RangeControl
						label={ __( 'Icon Size (px)', 'htmega-addons' ) }
						value={ attributes.iconSize }
						onChange={ ( size ) => setAttributes( { iconSize: size } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<DimensionsControl
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.margin }
						attributesKey={ 'margin' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.padding }
						attributesKey={ 'padding' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="teamContainer" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.color}
								onChangeColor={(color) => setAttributes({
									color: color
								})}
								reset={
									defaults.color.default !== attributes.color
								}
								onReset={() => setAttributes({
									color: defaults.color.default
								})}
							/>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.bgColor}
								gradient={attributes.bgGradient || true}
								onChangeColor={(color) => setAttributes({
									bgColor: color,
									bgGradient: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									bgColor: 'transparent',
									bgGradient: gradient
								})}
								reset={
									defaults.bgColor.default !== attributes.bgColor
									|| defaults.bgGradient.default !== attributes.bgGradient
								}
								onReset={() => setAttributes({
									bgColor: defaults.bgColor.default,
									bgGradient: defaults.bgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.borderType, "borderWidth": attributes.borderWidth, "borderColor": attributes.borderColor}}
								attributeKeys={{"borderType": "borderType", "borderWidth": "borderWidth", "borderColor": "borderColor"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.borderRadius }
								attributesKey={ 'borderRadius' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.shadow}
								attributesKey="shadow"
								setAttributes={setAttributes}
								reset={defaults.shadow.default.color !== attributes.shadow.color}
								onReset={() => setAttributes({shadow: defaults.shadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.colorHover}
								onChangeColor={(color) => setAttributes({
									colorHover: color
								})}
								reset={
									defaults.colorHover.default !== attributes.colorHover
								}
								onReset={() => setAttributes({
									colorHover: defaults.colorHover.default
								})}
							/>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.bgColorHover}
								gradient={attributes.bgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									bgColorHover: color,
									bgGradientHover: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									bgColorHover: 'transparent',
									bgGradientHover: gradient
								})}
								reset={
									defaults.bgColorHover.default !== attributes.bgColorHover
									|| defaults.bgGradientHover.default !== attributes.bgGradientHover
								}
								onReset={() => setAttributes({
									bgColorHover: defaults.bgColorHover.default,
									bgGradientHover: defaults.bgGradientHover.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.borderTypeHover, "borderWidth": attributes.borderWidthHover, "borderColor": attributes.borderColorHover}}
								attributeKeys={{"borderType": "borderTypeHover", "borderWidth": "borderWidthHover", "borderColor": "borderColorHover"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.borderRadiusHover }
								attributesKey={ 'borderRadiusHover' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.shadowHover}
								attributesKey="shadowHover"
								setAttributes={setAttributes}
								reset={defaults.shadowHover.default.color !== attributes.shadowHover.color}
								onReset={() => setAttributes({shadowHover: defaults.shadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>
			</InspectorStyleControls>

		</Fragment>
	);

}

export default Inspector;
