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
	BaseControl,
	TextareaControl 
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
	MediaUploadControl,
	TabsControl,
	TabsContent,
	PopoverControl,
	BorderControl,
	ColorControl,
	ShadowControl

} from "../../components";

import {HTML_TAGS} from '../../constants'

/**
 * Inspector controls
 */
const Inspector = ({ attributes, setAttributes }) => {

	const defaults = blockJson?.attributes;

	const changeStyle = (style) => {
		if(style === '1' || style === '4') {
			setAttributes({
				style,
				showTitle: true,
				showSubTitle: false,
				showDescription: true,
				showPrimaryButton: true,
				showSecondaryButton: true,
				showImage: true,
			})
		}
		if(style === '2') {
			setAttributes({
				style,
				showTitle: true,
				showSubTitle: true,
				showDescription: true,
				showPrimaryButton: true,
				showSecondaryButton: false,
				showImage: true,
			})
		}
		if(style === '3' || style === '5') {
			setAttributes({
				style,
				showTitle: true,
				showSubTitle: false,
				showDescription: true,
				showPrimaryButton: true,
				showSecondaryButton: false,
				showImage: false,
			})
		}
	}

	return (
		<Fragment>
			<InspectorTabsControl tabs={['general','styles']} />

			<InspectorGeneralControls>

				<PanelBodySettings title={ __( "Settings", 'htmega-addons' ) } initialOpen={true}>
					<SelectControl
						label={__('Style', 'htmega-addons')}
						value={attributes.style}
						options={[
							{label: __("One",'htmega-addons'), value: 1},
							{label: __("Two",'htmega-addons'), value: 2},
							{label: __("Three",'htmega-addons'), value: 3},
							{label: __("Four",'htmega-addons'), value: 4},
							{label: __("Five",'htmega-addons'), value: 5},
						]}
						onChange={(value) => changeStyle(value)}
					/>
					<SelectControl
						label={__('Title Tag', 'htmega-addons')}
						value={attributes.titleTag}
						options={HTML_TAGS}
						onChange={(tag) => setAttributes({ titleTag: tag})}
					/>
					<ToggleControl
						label={ __('Title', 'htmega-addons') }
						checked={ attributes.showTitle }
						onChange={ () => setAttributes({showTitle: !attributes.showTitle}) }
					/>
					{attributes.showTitle &&<TextControl
						value={ attributes.title }
						onChange={ ( value ) => setAttributes({title: value}) }
					/>}
					<ToggleControl
						label={ __('Sub Title', 'htmega-addons') }
						checked={ attributes.showSubTitle }
						onChange={ () => setAttributes({showSubTitle: !attributes.showSubTitle}) }
					/>
					{attributes.showSubTitle &&<TextControl
						value={ attributes.subTitle }
						onChange={ ( value ) => setAttributes({subTitle: value}) }
					/>}
					<ToggleControl
						label={ __('Description', 'htmega-addons') }
						checked={ attributes.showDescription }
						onChange={ () => setAttributes({showDescription: !attributes.showDescription}) }
					/>
					{attributes.showDescription && <TextareaControl
						value={ attributes.description }
						onChange={ ( value ) => setAttributes({description: value}) }
					/>}
					<ToggleControl
						label={ __('Primary Button', 'htmega-addons') }
						checked={ attributes.showPrimaryButton }
						onChange={ () => setAttributes({showPrimaryButton: !attributes.showPrimaryButton}) }
					/>
					{attributes.showPrimaryButton && <Fragment>
						<TextControl
							label={ __('Label', 'htmega-addons') }
							value={ attributes.primaryButton.label }
							onChange={ ( value ) => setAttributes({primaryButton: {...attributes.primaryButton, label: value}}) }
						/>
						<BaseControl className='htmega-link-control'>
							<PopoverControl icon='admin-links' iconSize={16} label={ __('Link', 'htmega-addons') } alt={ __('Link Options', 'htmega-addons') }>
								<ToggleControl
									label={ __('Open in new Tab', 'htmega-addons') }
									checked={ attributes.primaryButton.newTab }
									onChange={ () => setAttributes({primaryButton: {...attributes.primaryButton, newTab: !attributes.primaryButton.newTab}}) }
								/>
								<ToggleControl
									label={ __('Add no follow', 'htmega-addons') }
									checked={ attributes.primaryButton.noFollow }
									onChange={ () => setAttributes({primaryButton: {...attributes.primaryButton, noFollow: !attributes.primaryButton.noFollow}}) }
								/>
							</PopoverControl>
							<TextControl
								value={ attributes.primaryButton.link }
								placeholder={ __('https://your-site.com', 'htmega-addons') }
								onChange={ ( value ) => setAttributes({primaryButton: {...attributes.primaryButton, link: value}}) }
							/>
						</BaseControl>
					</Fragment>}
					<ToggleControl
						label={ __('Secondary Button', 'htmega-addons') }
						checked={ attributes.showSecondaryButton }
						onChange={ () => setAttributes({showSecondaryButton: !attributes.showSecondaryButton}) }
					/>
					{attributes.showSecondaryButton &&<Fragment>
						<TextControl
							label={ __('Label', 'htmega-addons') }
							value={ attributes.secondaryButton.label }
							onChange={ ( value ) => setAttributes({secondaryButton: {...attributes.secondaryButton, label: value}}) }
						/>
						<BaseControl className='htmega-link-control'>
							<PopoverControl icon='admin-links' iconSize={16} label={ __('Link', 'htmega-addons') } alt={ __('Link Options', 'htmega-addons') }>
								<ToggleControl
									label={ __('Open in new Tab', 'htmega-addons') }
									checked={ attributes.secondaryButton.newTab }
									onChange={ () => setAttributes({secondaryButton: {...attributes.secondaryButton, newTab: !attributes.secondaryButton.newTab}}) }
								/>
								<ToggleControl
									label={ __('Add no follow', 'htmega-addons') }
									checked={ attributes.secondaryButton.noFollow }
									onChange={ () => setAttributes({secondaryButton: {...attributes.secondaryButton, noFollow: !attributes.secondaryButton.noFollow}}) }
								/>
							</PopoverControl>
							<TextControl
								value={ attributes.secondaryButton.link }
								placeholder={ __('https://your-site.com', 'htmega-addons') }
								onChange={ ( value ) => setAttributes({secondaryButton: {...attributes.secondaryButton, link: value}}) }
							/>
						</BaseControl>
					</Fragment>}
				</PanelBodySettings>

			</InspectorGeneralControls>

			<InspectorStyleControls>
				<PanelBodySettings title={__('Content Area', 'htmega-addons')} initialOpen={ true }>
					<SelectControl
						label={__('Text Alignment', 'htmega-addons')}
						value={attributes.alignment}
						options={[
							{label: __("Default",'htmega-addons'), value: ""},
							{label: __("Left",'htmega-addons'), value: "left"},
							{label: __("Center",'htmega-addons'), value: "center"},
							{label: __("Right",'htmega-addons'), value: "right"},
						]}
						onChange={(value) => {
							setAttributes({alignment: value})
							if(value === 'left') setAttributes({buttonAlignment: 'flex-start'})
							if(value === 'center') setAttributes({buttonAlignment: 'center'})
							if(value === 'right') setAttributes({buttonAlignment: 'flex-end'})
							if(value === '') setAttributes({buttonAlignment: ''})
						}}
					/>
					<ColorControl
						label={__("Background Color", 'htmega-addons')}
						color={attributes.bgColor}
						gradient={attributes.bgGradient || true}
						onChangeColor={(color) => setAttributes({
							bgColor: color,
							bgGradient: 'none',
							bgImageHandler: defaults.bgImageHandler.default,
							bgImage: defaults.bgImage.default,
						})}
						onChangeGradient={(gradient) => setAttributes({
							bgColor: 'transparent',
							bgGradient: gradient,
							bgImageHandler: defaults.bgImageHandler.default,
							bgImage: defaults.bgImage.default,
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
					<MediaUploadControl 
						title={__('Background Image', 'htmega-addons')}
						ImageData = { attributes.bgImageHandler }
						onChange={ ( value ) => setAttributes({bgImageHandler: value, bgImage: value.url, bgGradient: 'none'}) }
					/>
					<SelectControl
						label={__('Background Repeat', 'htmega-addons')}
						value={attributes.bgImageRepeat}
						options={[
							{label: __("Repeat",'htmega-addons'), value: "repeat"},
							{label: __("No Repeat",'htmega-addons'), value: "no-repeat"},
							{label: __("Repeat X",'htmega-addons'), value: "repeat-x"},
							{label: __("Repeat Y",'htmega-addons'), value: "repeat-y"},
						]}
						onChange={(value) => setAttributes({bgImageRepeat: value})}
					/>
					<SelectControl
						label={__('Background Size', 'htmega-addons')}
						value={attributes.bgImageSize}
						options={[
							{label: __("Auto",'htmega-addons'), value: "auto"},
							{label: __("Contain",'htmega-addons'), value: "contain"},
							{label: __("Cover",'htmega-addons'), value: "cover"},
						]}
						onChange={(value) => setAttributes({bgImageSize: value})}
					/>
					<SelectControl
						label={__('Background Position X', 'htmega-addons')}
						value={attributes.bgImagePositionX}
						options={[
							{label: __("Left",'htmega-addons'), value: "left"},
							{label: __("Right",'htmega-addons'), value: "right"},
							{label: __("Center",'htmega-addons'), value: "center"},
						]}
						onChange={(value) => setAttributes({bgImagePositionX: value})}
					/>
					<SelectControl
						label={__('Background Position Y', 'htmega-addons')}
						value={attributes.bgImagePositionY}
						options={[
							{label: __("Top",'htmega-addons'), value: "top"},
							{label: __("Bottom",'htmega-addons'), value: "bottom"},
							{label: __("Center",'htmega-addons'), value: "center"},
						]}
						onChange={(value) => setAttributes({bgImagePositionY: value})}
					/>
					<RangeControl
						label={ __( 'Content & Button Gap', 'htmega-addons' ) }
						value={ attributes.gap }
						onChange={ ( value ) => setAttributes( { gap: value } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.padding }
						attributesKey={ 'padding' }
						setAttributes={ setAttributes }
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
				</PanelBodySettings>
				{attributes.showSubTitle && <PanelBodySettings title={__('Sub Title', 'htmega-addons')}>
					<ColorControl
						label={__("Color", 'htmega-addons')}
						color={attributes.subTitleColor}
						onChangeColor={(color) => setAttributes({
							subTitleColor: color
						})}
						reset={
							defaults.subTitleColor.default !== attributes.subTitleColor
						}
						onReset={() => setAttributes({
							subTitleColor: defaults.subTitleColor.default
						})}
					/>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.subTitleFontSize }
							onChange={ ( size ) => setAttributes( { subTitleFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.subTitleFontWeight}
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
							onChange={(value) => setAttributes({ subTitleFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.subTitleFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ subTitleFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.subTitleFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ subTitleFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.subTitleFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ subTitleFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.subTitleFontLineHeight }
							onChange={ ( height ) => setAttributes( { subTitleFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.subTitleFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { subTitleFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.subTitleMargin }
						attributesKey={ 'subTitleMargin' }
						setAttributes={ setAttributes }
					/>
				</PanelBodySettings>}
				{attributes.showTitle && <PanelBodySettings title={__('Title', 'htmega-addons')}>
					<ColorControl
						label={__("Color", 'htmega-addons')}
						color={attributes.titleColor}
						onChangeColor={(color) => setAttributes({
							titleColor: color
						})}
						reset={
							defaults.titleColor.default !== attributes.titleColor
						}
						onReset={() => setAttributes({
							titleColor: defaults.titleColor.default
						})}
					/>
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
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.titleFontLineHeight }
							onChange={ ( height ) => setAttributes( { titleFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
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
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.titleMargin }
						attributesKey={ 'titleMargin' }
						setAttributes={ setAttributes }
					/>
				</PanelBodySettings>}
				{attributes.showDescription && <PanelBodySettings title={__('Description', 'htmega-addons')}>
					<ColorControl
						label={__("Color", 'htmega-addons')}
						color={attributes.descColor}
						onChangeColor={(color) => setAttributes({
							descColor: color
						})}
						reset={
							defaults.descColor.default !== attributes.descColor
						}
						onReset={() => setAttributes({
							descColor: defaults.descColor.default
						})}
					/>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.descFontSize }
							onChange={ ( size ) => setAttributes( { descFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.descFontWeight}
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
							onChange={(value) => setAttributes({ descFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.descFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ descFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.descFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ descFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.descFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ descFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.descFontLineHeight }
							onChange={ ( height ) => setAttributes( { descFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.descFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { descFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.descMargin }
						attributesKey={ 'descMargin' }
						setAttributes={ setAttributes }
					/>
				</PanelBodySettings>}
				{attributes.showPrimaryButton && <PanelBodySettings title={__('Primary Button', 'htmega-addons')}>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.primaryBtnFontSize }
							onChange={ ( size ) => setAttributes( { primaryBtnFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.primaryBtnFontWeight}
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
							onChange={(value) => setAttributes({ primaryBtnFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.primaryBtnFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ primaryBtnFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.primaryBtnFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ primaryBtnFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.primaryBtnFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ primaryBtnFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.primaryBtnFontLineHeight }
							onChange={ ( height ) => setAttributes( { primaryBtnFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.primaryBtnFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { primaryBtnFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.primaryBtnPadding }
						attributesKey={ 'primaryBtnPadding' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="boxItem" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.primaryBtnColor}
								onChangeColor={(color) => setAttributes({
									primaryBtnColor: color
								})}
								reset={
									defaults.primaryBtnColor.default !== attributes.primaryBtnColor
								}
								onReset={() => setAttributes({
									primaryBtnColor: defaults.primaryBtnColor.default
								})}
							/>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.primaryBtnBgColor}
								gradient={attributes.primaryBtnBgGradient || true}
								onChangeColor={(color) => setAttributes({
									primaryBtnBgColor: color,
									primaryBtnBgGradient: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									primaryBtnBgColor: 'transparent',
									primaryBtnBgGradient: gradient
								})}
								reset={
									defaults.primaryBtnBgColor.default !== attributes.primaryBtnBgColor
									|| defaults.primaryBtnBgGradient.default !== attributes.primaryBtnBgGradient
								}
								onReset={() => setAttributes({
									primaryBtnBgColor: defaults.primaryBtnBgColor.default,
									primaryBtnBgGradient: defaults.primaryBtnBgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.primaryBtnBorderType, "borderWidth": attributes.primaryBtnBorderWidth, "borderColor": attributes.primaryBtnBorderColor}}
								attributeKeys={{"borderType": "primaryBtnBorderType", "borderWidth": "primaryBtnBorderWidth", "borderColor": "primaryBtnBorderColor"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.primaryBtnBorderRadius }
								attributesKey={ 'primaryBtnBorderRadius' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.primaryBtnShadow}
								attributesKey="primaryBtnShadow"
								setAttributes={setAttributes}
								reset={defaults.primaryBtnShadow.default.color !== attributes.primaryBtnShadow.color}
								onReset={() => setAttributes({primaryBtnShadow: defaults.primaryBtnShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.primaryBtnColorHover}
								onChangeColor={(color) => setAttributes({
									primaryBtnColorHover: color
								})}
								reset={
									defaults.primaryBtnColorHover.default !== attributes.primaryBtnColorHover
								}
								onReset={() => setAttributes({
									primaryBtnColorHover: defaults.primaryBtnColorHover.default
								})}
							/>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.primaryBtnBgColorHover}
								gradient={attributes.primaryBtnBgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									primaryBtnBgColorHover: color,
									primaryBtnBgGradientHover: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									primaryBtnBgColorHover: 'transparent',
									primaryBtnBgGradientHover: gradient
								})}
								reset={
									defaults.primaryBtnBgColorHover.default !== attributes.primaryBtnBgColorHover
									|| defaults.primaryBtnBgGradientHover.default !== attributes.primaryBtnBgGradientHover
								}
								onReset={() => setAttributes({
									primaryBtnBgColorHover: defaults.primaryBtnBgColorHover.default,
									primaryBtnBgGradientHover: defaults.primaryBtnBgGradientHover.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.primaryBtnBorderTypeHover, "borderWidth": attributes.primaryBtnBorderWidthHover, "borderColor": attributes.primaryBtnBorderColorHover}}
								attributeKeys={{"borderType": "primaryBtnBorderTypeHover", "borderWidth": "primaryBtnBorderWidthHover", "borderColor": "primaryBtnBorderColorHover"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.primaryBtnBorderRadiusHover }
								attributesKey={ 'primaryBtnBorderRadiusHover' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.primaryBtnShadowHover}
								attributesKey="primaryBtnShadowHover"
								setAttributes={setAttributes}
								reset={defaults.primaryBtnShadowHover.default.color !== attributes.primaryBtnShadowHover.color}
								onReset={() => setAttributes({primaryBtnShadowHover: defaults.primaryBtnShadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}
				{attributes.showSecondaryButton && <PanelBodySettings title={__('Secondary Button', 'htmega-addons')}>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.secondaryBtnFontSize }
							onChange={ ( size ) => setAttributes( { secondaryBtnFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.secondaryBtnFontWeight}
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
							onChange={(value) => setAttributes({ secondaryBtnFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.secondaryBtnFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ secondaryBtnFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.secondaryBtnFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ secondaryBtnFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.secondaryBtnFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ secondaryBtnFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.secondaryBtnFontLineHeight }
							onChange={ ( height ) => setAttributes( { secondaryBtnFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.secondaryBtnFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { secondaryBtnFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.secondaryBtnPadding }
						attributesKey={ 'secondaryBtnPadding' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="boxItem" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.secondaryBtnColor}
								onChangeColor={(color) => setAttributes({
									secondaryBtnColor: color
								})}
								reset={
									defaults.secondaryBtnColor.default !== attributes.secondaryBtnColor
								}
								onReset={() => setAttributes({
									secondaryBtnColor: defaults.secondaryBtnColor.default
								})}
							/>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.secondaryBtnBgColor}
								gradient={attributes.secondaryBtnBgGradient || true}
								onChangeColor={(color) => setAttributes({
									secondaryBtnBgColor: color,
									secondaryBtnBgGradient: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									secondaryBtnBgColor: 'transparent',
									secondaryBtnBgGradient: gradient
								})}
								reset={
									defaults.secondaryBtnBgColor.default !== attributes.secondaryBtnBgColor
									|| defaults.secondaryBtnBgGradient.default !== attributes.secondaryBtnBgGradient
								}
								onReset={() => setAttributes({
									secondaryBtnBgColor: defaults.secondaryBtnBgColor.default,
									secondaryBtnBgGradient: defaults.secondaryBtnBgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.secondaryBtnBorderType, "borderWidth": attributes.secondaryBtnBorderWidth, "borderColor": attributes.secondaryBtnBorderColor}}
								attributeKeys={{"borderType": "secondaryBtnBorderType", "borderWidth": "secondaryBtnBorderWidth", "borderColor": "secondaryBtnBorderColor"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.secondaryBtnBorderRadius }
								attributesKey={ 'secondaryBtnBorderRadius' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.secondaryBtnShadow}
								attributesKey="secondaryBtnShadow"
								setAttributes={setAttributes}
								reset={defaults.secondaryBtnShadow.default.color !== attributes.secondaryBtnShadow.color}
								onReset={() => setAttributes({secondaryBtnShadow: defaults.secondaryBtnShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.secondaryBtnColorHover}
								onChangeColor={(color) => setAttributes({
									secondaryBtnColorHover: color
								})}
								reset={
									defaults.secondaryBtnColorHover.default !== attributes.secondaryBtnColorHover
								}
								onReset={() => setAttributes({
									secondaryBtnColorHover: defaults.secondaryBtnColorHover.default
								})}
							/>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.secondaryBtnBgColorHover}
								gradient={attributes.secondaryBtnBgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									secondaryBtnBgColorHover: color,
									secondaryBtnBgGradientHover: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									secondaryBtnBgColorHover: 'transparent',
									secondaryBtnBgGradientHover: gradient
								})}
								reset={
									defaults.secondaryBtnBgColorHover.default !== attributes.secondaryBtnBgColorHover
									|| defaults.secondaryBtnBgGradientHover.default !== attributes.secondaryBtnBgGradientHover
								}
								onReset={() => setAttributes({
									secondaryBtnBgColorHover: defaults.secondaryBtnBgColorHover.default,
									secondaryBtnBgGradientHover: defaults.secondaryBtnBgGradientHover.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.secondaryBtnBorderTypeHover, "borderWidth": attributes.secondaryBtnBorderWidthHover, "borderColor": attributes.secondaryBtnBorderColorHover}}
								attributeKeys={{"borderType": "secondaryBtnBorderTypeHover", "borderWidth": "secondaryBtnBorderWidthHover", "borderColor": "secondaryBtnBorderColorHover"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.secondaryBtnBorderRadiusHover }
								attributesKey={ 'secondaryBtnBorderRadiusHover' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.secondaryBtnShadowHover}
								attributesKey="secondaryBtnShadowHover"
								setAttributes={setAttributes}
								reset={defaults.secondaryBtnShadowHover.default.color !== attributes.secondaryBtnShadowHover.color}
								onReset={() => setAttributes({secondaryBtnShadowHover: defaults.secondaryBtnShadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}
			</InspectorStyleControls>
		</Fragment>
	);

}

export default Inspector;
