/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';
import {  
	SelectControl,
	ButtonGroup,
	Button,
	ToggleControl,
	RangeControl,
	BaseControl
} from '@wordpress/components';
import { alignLeft, alignRight } from '@wordpress/icons';
import { dispatch, select } from '@wordpress/data';

import {HTML_TAGS} from '../../constants'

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
const Inspector = ({ attributes, setAttributes, clientId }) => {
	const defaults = blockJson.attributes;

	const { getBlockOrder  } = select( 'core/block-editor' );
	const { updateBlockAttributes } = dispatch( 'core/block-editor' );
	const innerBlockIds = getBlockOrder( clientId );
	const updateData = (key, value) => {
		setAttributes({[key]: value})
		innerBlockIds?.forEach(innerBLockId => {
			updateBlockAttributes(innerBLockId, {
				[key]: value
			});
		})
	}

	return (
		<Fragment>
			<InspectorTabsControl tabs={['general','styles']} />

			<InspectorGeneralControls>

				<PanelBodySettings title={__("Settings", 'htmega-addons')} initialOpen={true}>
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
						onChange={(style) => setAttributes({style: style})}
					/>
					<SelectControl
						label={__('Title Tag', 'htmega-addons')}
						value={attributes.titleTag}
						options={HTML_TAGS}
						onChange={(tag) => updateData('titleTag', tag )}
					/>
					<ToggleControl
						label={ __('separator', 'htmega-addons') }
						checked={ attributes.separator }
						onChange={ () => setAttributes( {separator: !attributes.separator} ) }
					/>
				</PanelBodySettings>

				<PanelBodySettings title={__("Icon", 'htmega-addons')}>
					<IconControl
						label={__('Inactive Icon','htmega-addons') }
						onReset={ () => updateData( 'iconInActive', defaults.iconInActive.default ) }
						value={ attributes.iconInActive }
						onChange={(icon) => updateData('iconInActive', icon )}
					/>
					<IconControl
						label={__('Active Icon','htmega-addons') }
						onReset={ () => updateData( 'iconActive', defaults.iconActive.default ) }
						value={ attributes.iconActive }
						onChange={(icon) => updateData('iconActive', icon )}
					/>
					<BaseControl label='Icon Alignment'>
						<ButtonGroup className='htmega-tag-button-group'>
							<Button variant={attributes.iconAlignment === 'left' && 'primary'} onClick={() => setAttributes({ iconAlignment: 'left' })} icon={alignLeft} />
							<Button variant={attributes.iconAlignment === 'right' && 'primary'} onClick={() => setAttributes({ iconAlignment: 'right' })} icon={alignRight} />
						</ButtonGroup>
					</BaseControl>
				</PanelBodySettings>

			</InspectorGeneralControls>

			<InspectorStyleControls>

				<PanelBodySettings title={__("Card", 'htmega-addons')} initialOpen={true}>
					<RangeControl
						label={ __( 'Gap Between Card\'s', 'htmega-addons' ) }
						value={ attributes.accordionCardGap }
						onChange={ ( gap ) => setAttributes( { accordionCardGap: gap } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<BorderControl
						values={{"borderType": attributes.accordionCardBorderType, "borderWidth": attributes.accordionCardBorderWidth, "borderColor": attributes.accordionCardBorderColor}}
						attributeKeys={{"borderType": "accordionCardBorderType", "borderWidth": "accordionCardBorderWidth", "borderColor": "accordionCardBorderColor"}}
						setAttributes={setAttributes}
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.accordionCardBorderRadius }
						attributesKey={ 'accordionCardBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="accordionCard" tabs={[ 'normal', 'hover', 'active' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label="Background Color"
								color={attributes.accordionCardBgColor}
								gradient={attributes.accordionCardBgGradient || true}
								onChangeColor={(color) => setAttributes({ 
									accordionCardBgColor: color,
									accordionCardBgGradient: defaults.accordionCardBgGradient.default
								})}
								onChangeGradient={(gradient) => setAttributes({ 
									accordionCardBgColor: defaults.accordionCardBgColor.default,
									accordionCardBgGradient: gradient
								})}
								reset={
									defaults.accordionCardBgColor.default !== attributes.accordionCardBgColor
									|| defaults.accordionCardBgGradient.default !== attributes.accordionCardBgGradient
								}
								onReset={() => setAttributes({
									accordionCardBgColor: defaults.accordionCardBgColor.default,
									accordionCardBgGradient: defaults.accordionCardBgGradient.default
								})}
							/>
							<ShadowControl
								value={attributes.accordionCardShadow}
								attributesKey="accordionCardShadow"
								setAttributes={setAttributes}
								reset={defaults.accordionCardShadow.default.color !== attributes.accordionCardShadow.color}
								onReset={() => setAttributes({accordionCardShadow: defaults.accordionCardShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label="Background Color"
								color={attributes.accordionCardBgColorHover}
								gradient={attributes.accordionCardBgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									accordionCardBgColorHover: color,
									accordionCardBgGradientHover: defaults.accordionCardBgGradientHover.default
								})}
								onChangeGradient={(gradient) => setAttributes({
									accordionCardBgColorHover: defaults.accordionCardBgColorHover.default,
									accordionCardBgGradientHover: gradient
								})}
								reset={
									defaults.accordionCardBgColorHover.default !== attributes.accordionCardBgColorHover
									|| defaults.accordionCardBgGradientHover.default !== attributes.accordionCardBgGradientHover
								}
								onReset={() => setAttributes({
									accordionCardBgColorHover: defaults.accordionCardBgColorHover.default,
									accordionCardBgGradientHover: defaults.accordionCardBgGradientHover.default
								})}
							/>
							<ShadowControl
								value={attributes.accordionCardShadowHover}
								attributesKey="accordionCardShadowHover"
								setAttributes={setAttributes}
								reset={defaults.accordionCardShadowHover.default.color !== attributes.accordionCardShadowHover.color}
								onReset={() => setAttributes({accordionCardShadowHover: defaults.accordionCardShadowHover.default})}
							/>
							{attributes.accordionCardBorderType !== '' && attributes.accordionCardBorderType !== 'none' && <ColorControl
								label="Border Color"
								color={attributes.accordionCardBorderColorHover}
								onChangeColor={(color) => setAttributes({ accordionCardBorderColorHover: color })}
								reset={defaults.accordionCardBorderColorHover.default !== attributes.accordionCardBorderColorHover}
								onReset={() => setAttributes({ accordionCardBorderColorHover: defaults.accordionCardBorderColorHover.default })}
							/>}
						</TabsContent>
						<TabsContent name='active'>
							<ColorControl
								label="Background Color"
								color={attributes.accordionCardBgColorActive}
								gradient={attributes.accordionCardBgGradientActive || true}
								onChangeColor={(color) => setAttributes({
									accordionCardBgColorActive: color,
									accordionCardBgGradientActive: defaults.accordionCardBgGradientActive.default
								})}
								onChangeGradient={(gradient) => setAttributes({
									accordionCardBgColorActive: defaults.accordionCardBgColorActive.default,
									accordionCardBgGradientActive: gradient
								})}
								reset={
									defaults.accordionCardBgColorActive.default !== attributes.accordionCardBgColorActive
									|| defaults.accordionCardBgGradientActive.default !== attributes.accordionCardBgGradientActive
								}
								onReset={() => setAttributes({ 
									accordionCardBgColorActive: defaults.accordionCardBgColorActive.default,
									accordionCardBgGradientActive: defaults.accordionCardBgGradientActive.default
								})}
							/>
							<ShadowControl
								value={attributes.accordionCardShadowActive}
								attributesKey="accordionCardShadowActive"
								setAttributes={setAttributes}
								reset={defaults.accordionCardShadowActive.default.color !== attributes.accordionCardShadowActive.color}
								onReset={() => setAttributes({accordionCardShadowActive: defaults.accordionCardShadowActive.default})}
							/>
							{attributes.accordionCardBorderType !== '' && attributes.accordionCardBorderType !== 'none' && <ColorControl
								label="Border Color"
								color={attributes.accordionCardBorderColorActive}
								onChangeColor={(color) => setAttributes({ accordionCardBorderColorActive: color })}
								reset={defaults.accordionCardBorderColorActive.default !== attributes.accordionCardBorderColorActive}
								onReset={() => setAttributes({ accordionCardBorderColorActive: defaults.accordionCardBorderColorActive.default })}
							/>}
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>

				<PanelBodySettings title={__("Icon", 'htmega-addons')}>
					<RangeControl
						label={ __( 'Icon Size', 'htmega-addons' ) }
						value={ attributes.iconSize }
						onChange={ ( size ) => setAttributes( { iconSize: size } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<RangeControl
						label={ __( 'Background Size', 'htmega-addons' ) }
						value={ attributes.iconBgSize }
						onChange={ ( size ) => setAttributes( { iconBgSize: size } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<RangeControl
						label={ __( 'Gap Between Icon & Title', 'htmega-addons' ) }
						value={ attributes.iconGap }
						onChange={ ( gap ) => setAttributes( { iconGap: gap } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<BorderControl
						values={{"borderType": attributes.iconBorderType, "borderWidth": attributes.iconBorderWidth, "borderColor": attributes.iconBorderColor}}
						attributeKeys={{"borderType": "iconBorderType", "borderWidth": "iconBorderWidth", "borderColor": "iconBorderColor"}}
						setAttributes={setAttributes}
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.iconBorderRadius }
						attributesKey={ 'iconBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="cardIcon" tabs={[ 'normal', 'hover', 'active' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label="Color"
								color={attributes.iconColor}
								onChangeColor={(color) => setAttributes({ iconColor: color })}
								reset={defaults.iconColor.default !== attributes.iconColor}
								onReset={() => setAttributes({ iconColor: defaults.iconColor.default })}
							/>
							<ColorControl
								label="Background Color"
								color={attributes.iconBgColor}
								gradient={attributes.iconBgGradient || true}
								onChangeColor={(color) => setAttributes({
									iconBgColor: color,
									iconBgGradient: defaults.iconBgGradient.default
								})}
								onChangeGradient={(gradient) => setAttributes({
									iconBgColor: defaults.iconBgColor.default,
									iconBgGradient: gradient
								})}
								reset={
									defaults.iconBgColor.default !== attributes.iconBgColor
									|| defaults.iconBgGradient.default !== attributes.iconBgGradient
								}
								onReset={() => setAttributes({
									iconBgColor: defaults.iconBgColor.default,
									iconBgGradient: defaults.iconBgGradient.default
								})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label="Color"
								color={attributes.iconColorHover}
								onChangeColor={(color) => setAttributes({ iconColorHover: color })}
								reset={defaults.iconColorHover.default !== attributes.iconColorHover}
								onReset={() => setAttributes({ iconColorHover: defaults.iconColorHover.default })}
							/>
							<ColorControl
								label="Background Color"
								color={attributes.iconBgColorHover}
								gradient={attributes.iconBgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									iconBgColorHover: color,
									iconBgGradientHover: defaults.iconBgGradientHover.default
								})}
								onChangeGradient={(gradient) => setAttributes({
									iconBgColorHover: defaults.iconBgColorHover.default,
									iconBgGradientHover: gradient
								})}
								reset={
									defaults.iconBgColorHover.default !== attributes.iconBgColorHover
									|| defaults.iconBgGradientHover.default !== attributes.iconBgGradientHover
								}
								onReset={() => setAttributes({
									iconBgColorHover: defaults.iconBgColorHover.default,
									iconBgGradientHover: defaults.iconBgGradientHover.default
								})}
							/>
							{attributes.iconBorderType !== '' && attributes.iconBorderType !== 'none' && <ColorControl
								label="Color"
								color={attributes.iconBorderColorHover}
								onChangeColor={(color) => setAttributes({ iconBorderColorHover: color })}
								reset={defaults.iconBorderColorHover.default !== attributes.iconBorderColorHover}
								onReset={() => setAttributes({ iconBorderColorHover: defaults.iconBorderColorHover.default })}
							/>}
						</TabsContent>
						<TabsContent name='active'>
							<ColorControl
								label="Color"
								color={attributes.iconColorActive}
								onChangeColor={(color) => setAttributes({ iconColorActive: color })}
								reset={defaults.iconColorActive.default !== attributes.iconColorActive}
								onReset={() => setAttributes({ iconColorActive: defaults.iconColorActive.default })}
							/>
							<ColorControl
								label="Background Color"
								color={attributes.iconBgColorActive}
								gradient={attributes.iconBgGradientActive || true}
								onChangeColor={(color) => setAttributes({
									iconBgColorActive: color,
									iconBgGradientActive: defaults.iconBgGradientActive.default
								})}
								onChangeGradient={(gradient) => setAttributes({
									iconBgColorActive: defaults.iconBgColorActive.default,
									iconBgGradientActive: gradient
								})}
								reset={
									defaults.iconBgColorActive.default !== attributes.iconBgColorActive 
									|| defaults.iconBgGradientActive.default !== attributes.iconBgGradientActive
								}
								onReset={() => setAttributes({
									iconBgColorActive: defaults.iconBgColorActive.default,
									iconBgGradientActive: defaults.iconBgGradientActive.default
								})}
							/>
							{attributes.iconBorderType !== '' && attributes.iconBorderType !== 'none' && <ColorControl
								label="Color"
								color={attributes.iconBorderColorActive}
								onChangeColor={(color) => setAttributes({ iconBorderColorActive: color })}
								reset={defaults.iconBorderColorActive.default !== attributes.iconBorderColorActive}
								onReset={() => setAttributes({ iconBorderColorActive: defaults.iconBorderColorActive.default })}
							/>}
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>

				<PanelBodySettings title={__("Title", 'htmega-addons')}>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.titleFontSize }
							onChange={ ( size ) => setAttributes( { titleFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.titleFontWeight}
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
							onChange={(value) => setAttributes({ titleFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.titleFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ titleFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.titleFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ titleFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.titleFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ titleFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (PX)', 'htmega-addons' ) }
							value={ attributes.titleFontLineHeight }
							onChange={ ( height ) => setAttributes( { titleFontLineHeight: height } ) }
							min={ 1 }
							step={ 0.1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.titleFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { titleFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.titlePadding }
						attributesKey={ 'titlePadding' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="cardTitle" tabs={[ 'normal', 'hover', 'active' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label="Color"
								color={attributes.titleColor}
								onChangeColor={(color) => setAttributes({ titleColor: color })}
								reset={defaults.titleColor.default !== attributes.titleColor}
								onReset={() => setAttributes({ titleColor: defaults.titleColor.default })}
							/>
							<ColorControl
								label="Background Color"
								color={attributes.titleBgColor}
								gradient={attributes.titleBgGradient || true}
								onChangeColor={(color) => setAttributes({
									titleBgColor: color,
									titleBgGradient: defaults.titleBgGradient.default
								})}
								onChangeGradient={(gradient) => setAttributes({
									titleBgColor: defaults.titleBgColor.default,
									titleBgGradient: gradient
								})}
								reset={
									defaults.titleBgColor.default !== attributes.titleBgColor
									|| defaults.titleBgGradient.default !== attributes.titleBgGradient
								}
								onReset={() => setAttributes({
									titleBgColor: defaults.titleBgColor.default,
									titleBgGradient: defaults.titleBgGradient.default
								})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label="Color"
								color={attributes.titleColorHover}
								onChangeColor={(color) => setAttributes({ titleColorHover: color })}
								reset={defaults.titleColorHover.default !== attributes.titleColorHover}
								onReset={() => setAttributes({ titleColorHover: defaults.titleColorHover.default })}
							/>
							<ColorControl
								label="Background Color"
								color={attributes.titleBgColorHover}
								gradient={attributes.titleBgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									titleBgColorHover: color,
									titleBgGradientHover: defaults.titleBgGradientHover.default
								})}
								onChangeGradient={(gradient) => setAttributes({
									titleBgColorHover: defaults.titleBgColorHover.default,
									titleBgGradientHover: gradient
								})}
								reset={
									defaults.titleBgColorHover.default !== attributes.titleBgColorHover
									|| defaults.titleBgGradientHover.default !== attributes.titleBgGradientHover
								}
								onReset={() => setAttributes({
									titleBgColorHover: defaults.titleBgColorHover.default,
									titleBgGradientHover: defaults.titleBgGradientHover.default
								})}
							/>
						</TabsContent>
						<TabsContent name='active'>
							<ColorControl
								label="Color"
								color={attributes.titleColorActive}
								onChangeColor={(color) => setAttributes({ titleColorActive: color })}
								reset={defaults.titleColorActive.default !== attributes.titleColorActive}
								onReset={() => setAttributes({ titleColorActive: defaults.titleColorActive.default })}
							/>
							<ColorControl
								label="Background Color"
								color={attributes.titleBgColorActive}
								gradient={attributes.titleBgGradientActive || true}
								onChangeColor={(color) => setAttributes({
									titleBgColorActive: color,
									titleBgGradientActive: defaults.titleBgGradientActive.default
								})}
								onChangeGradient={(gradient) => setAttributes({
									titleBgColorActive: defaults.titleBgColorActive.default,
									titleBgGradientActive: gradient
								})}
								reset={
									defaults.titleBgColorActive.default !== attributes.titleBgColorActive
									|| defaults.titleBgGradientActive.default !== attributes.titleBgGradientActive
								}
								onReset={() => setAttributes({
									titleBgColorActive: defaults.titleBgColorActive.default,
									titleBgGradientActive: defaults.titleBgGradientActive.default
								})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>

				<PanelBodySettings title={__("Content", 'htmega-addons')}>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.bodyPadding }
						attributesKey={ 'bodyPadding' }
						setAttributes={ setAttributes }
					/>
					<ColorControl
						label="Background Color"
						color={attributes.bodyBgColor}
						gradient={attributes.bodyBgGradient || true}
						onChangeColor={(color) => setAttributes({
							bodyBgColor: color,
							bodyBgGradient: defaults.bodyBgGradient.default
						})}
						onChangeGradient={(gradient) => setAttributes({
							bodyBgColor: defaults.bodyBgGradient.default,
							bodyBgGradient: gradient
						})}
						reset={
							defaults.bodyBgColor.default !== attributes.bodyBgColor
							|| defaults.bodyBgGradient.default !== attributes.bodyBgGradient
						}
						onReset={() => setAttributes({
							bodyBgColor: defaults.bodyBgColor.default,
							bodyBgGradient: defaults.bodyBgGradient.default
						})}
					/>
				</PanelBodySettings>

			</InspectorStyleControls>

		</Fragment>
	);

}

export default Inspector;
