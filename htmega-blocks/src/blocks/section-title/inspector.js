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
	PopoverControl,
	BorderControl,
	ColorControl

} from "../../components";

import {HTML_TAGS} from '../../constants'

/**
 * Inspector controls
 */
const Inspector = ({ attributes, setAttributes }) => {

	const defaults = blockJson?.attributes;

	const changeStyle = (style) => {
		if(style === '2') {
			setAttributes({
				style,
				showTitle: true,
				showSubTitle: false,
				showDescription: true,
				showPlaceholder: true,
				titleSeparator: false,
				subTitleSeparator: false,
				descriptionSeparator: false,
			})
		} else {
			setAttributes({
				style,
				showTitle: true,
				showSubTitle: true,
				showDescription: false,
				showPlaceholder: false,
				titleSeparator: false,
				subTitleSeparator: false,
				descriptionSeparator: false,
			})
		}
		if(style === '4') setAttributes({titleSeparator: true})
		if(style === '5') setAttributes({subTitleSeparator: true})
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
						label={ __('Show Title', 'htmega-addons') }
						checked={ attributes.showTitle }
						onChange={ () => setAttributes({showTitle: !attributes.showTitle}) }
					/>
					<ToggleControl
						label={ __('Show Sub Title', 'htmega-addons') }
						checked={ attributes.showSubTitle }
						onChange={ () => setAttributes({showSubTitle: !attributes.showSubTitle}) }
					/>
					<ToggleControl
						label={ __('Show Description', 'htmega-addons') }
						checked={ attributes.showDescription }
						onChange={ () => setAttributes({showDescription: !attributes.showDescription}) }
					/>
					<ToggleControl
						label={ __('Show Placeholder', 'htmega-addons') }
						checked={ attributes.showPlaceholder }
						onChange={ () => setAttributes({showPlaceholder: !attributes.showPlaceholder}) }
					/>
				</PanelBodySettings>

				{attributes.showTitle && <PanelBodySettings title={ __( "Title", 'htmega-addons' ) }>
					<TextControl
						label={ __('Text', 'htmega-addons') }
						value={ attributes.title }
						onChange={ ( value ) => setAttributes({title: value}) }
						placeholder={__('Add Your Title Text Here', 'htmega-addons')}
						help={__('Put the highlighted word in between the span tags!', 'htmega-addons')}
					/>
					<ToggleControl
						label={ __('Separator', 'htmega-addons') }
						checked={ attributes.titleSeparator }
						onChange={ () => setAttributes({titleSeparator: !attributes.titleSeparator}) }
					/>
					{attributes.titleSeparator && <Fragment>
						<SelectControl
							label={__('Position', 'htmega-addons')}
							value={attributes.titleSeparatorPosition}
							options={[
								{label: __("Default",'htmega-addons'), value: ""},
								{label: __("Before",'htmega-addons'), value: "before"},
								{label: __("After",'htmega-addons'), value: "after"},
							]}
							onChange={(value) => setAttributes({titleSeparatorPosition: value})}
						/>
						<MediaUploadControl 
							title={__('Choose Custom Separator Image', 'htmega-addons')}
							ImageData = { attributes.titleSeparatorImage }
							onChange={ ( value ) => setAttributes({titleSeparatorImage: value}) }
						/>
					</Fragment>}
				</PanelBodySettings>}

				{attributes.showSubTitle && <PanelBodySettings title={ __( "Sub Title", 'htmega-addons' ) }>
					<TextControl
						label={ __('Text', 'htmega-addons') }
						value={ attributes.subTitle }
						onChange={ ( value ) => setAttributes({subTitle: value}) }
						placeholder={__('Add Your Sub Title Text Here', 'htmega-addons')}
					/>
					<SelectControl
						label={__('Position', 'htmega-addons')}
						value={attributes.subTitlePosition}
						options={[
							{label: __("Default",'htmega-addons'), value: ''},
							{label: __("Before Title",'htmega-addons'), value: "before"},
							{label: __("After Title",'htmega-addons'), value: "after"},
						]}
						onChange={(value) => setAttributes({subTitlePosition: value})}
					/>
					<ToggleControl
						label={ __('Separator', 'htmega-addons') }
						checked={ attributes.subTitleSeparator }
						onChange={ () => setAttributes({subTitleSeparator: !attributes.subTitleSeparator}) }
					/>
					{attributes.subTitleSeparator && <Fragment>
						<SelectControl
							label={__('Position', 'htmega-addons')}
							value={attributes.subTitleSeparatorPosition}
							options={[
								{label: __("Default",'htmega-addons'), value: ""},
								{label: __("Before",'htmega-addons'), value: "before"},
								{label: __("After",'htmega-addons'), value: "after"},
							]}
							onChange={(value) => setAttributes({subTitleSeparatorPosition: value})}
						/>
						<MediaUploadControl 
							title={__('Choose Custom Separator Image', 'htmega-addons')}
							ImageData = { attributes.subTitleSeparatorImage }
							onChange={ ( value ) => setAttributes({subTitleSeparatorImage: value}) }
						/>
					</Fragment>}
				</PanelBodySettings>}

				{attributes.showDescription && <PanelBodySettings title={ __( "Description", 'htmega-addons' ) }>
					<TextareaControl
						label={ __('Text', 'htmega-addons') }
						value={ attributes.description }
						onChange={ ( value ) => setAttributes({description: value}) }
						placeholder={__('Add Your Description Text Here', 'htmega-addons')}
						help={__('To break a line you can use "br" tag or other tags as you needed.', 'htmega-addons')}
					/>
					<ToggleControl
						label={ __('Separator', 'htmega-addons') }
						checked={ attributes.descriptionSeparator }
						onChange={ () => setAttributes({descriptionSeparator: !attributes.descriptionSeparator}) }
					/>
					{attributes.descriptionSeparator && <Fragment>
						<SelectControl
							label={__('Position', 'htmega-addons')}
							value={attributes.descriptionSeparatorPosition}
							options={[
								{label: __("Default",'htmega-addons'), value: ""},
								{label: __("Before",'htmega-addons'), value: "before"},
								{label: __("After",'htmega-addons'), value: "after"},
							]}
							onChange={(value) => setAttributes({descriptionSeparatorPosition: value})}
						/>
						<MediaUploadControl 
							title={__('Choose Custom Separator Image', 'htmega-addons')}
							ImageData = { attributes.descriptionSeparatorImage }
							onChange={ ( value ) => setAttributes({descriptionSeparatorImage: value}) }
						/>
					</Fragment>}
				</PanelBodySettings>}

				{attributes.showPlaceholder && <PanelBodySettings title={ __( "Placeholder", 'htmega-addons' ) }>
					<TextControl
						label={ __('Placeholder', 'htmega-addons') }
						value={ attributes.placeholder }
						onChange={ ( value ) => setAttributes({placeholder: value}) }
						placeholder={__('Add Your Placeholder Text Here', 'htmega-addons')}
					/>
					<SelectControl
						label={__('Vertical Position', 'htmega-addons')}
						value={attributes.placeholderVPosition}
						options={[
							{label: __("Default",'htmega-addons'), value: ''},
							{label: __("Top",'htmega-addons'), value: "top"},
							{label: __("Middle",'htmega-addons'), value: "middle"},
							{label: __("Bottom",'htmega-addons'), value: "bottom"},
						]}
						onChange={(value) => setAttributes({placeholderVPosition: value})}
					/>
					<SelectControl
						label={__('Horizontal Position', 'htmega-addons')}
						value={attributes.placeholderHPosition}
						options={[
							{label: __("Default",'htmega-addons'), value: ''},
							{label: __("Left",'htmega-addons'), value: "left"},
							{label: __("Center",'htmega-addons'), value: "center"},
							{label: __("Right",'htmega-addons'), value: "right"},
						]}
						onChange={(value) => setAttributes({placeholderHPosition: value})}
					/>
				</PanelBodySettings>}

			</InspectorGeneralControls>

			<InspectorStyleControls>
				<PanelBodySettings title={__('Content', 'htmega-addons')} initialOpen={ true }>
					<SelectControl
						label={__('Text Alignment', 'htmega-addons')}
						value={attributes.contentAlignment}
						options={[
							{label: __("Default",'htmega-addons'), value: ""},
							{label: __("Left",'htmega-addons'), value: "left"},
							{label: __("Center",'htmega-addons'), value: "center"},
							{label: __("Right",'htmega-addons'), value: "right"},
						]}
						onChange={(value) => {
							setAttributes({contentAlignment: value})
							if(value === 'left') setAttributes({separatorAlignment: 'flex-start'})
							if(value === 'center') setAttributes({separatorAlignment: 'center'})
							if(value === 'right') setAttributes({separatorAlignment: 'flex-end'})
							if(value === '') setAttributes({separatorAlignment: ''})
						}}
					/>
					<ColorControl
						label={__("Background Color", 'htmega-addons')}
						color={attributes.contentBgColor}
						gradient={attributes.contentBgGradient || true}
						onChangeColor={(color) => setAttributes({
							contentBgColor: color,
							contentBgGradient: 'none'
						})}
						onChangeGradient={(gradient) => setAttributes({
							contentBgColor: 'transparent',
							contentBgGradient: gradient
						})}
						reset={
							defaults.contentBgColor.default !== attributes.contentBgColor
							|| defaults.contentBgGradient.default !== attributes.contentBgGradient
						}
						onReset={() => setAttributes({
							contentBgColor: defaults.contentBgColor.default,
							contentBgGradient: defaults.contentBgGradient.default
						})}
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.contentPadding }
						attributesKey={ 'contentPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.contentMargin }
						attributesKey={ 'contentMargin' }
						setAttributes={ setAttributes }
					/>
					<BorderControl
						values={{"borderType": attributes.contentBorderType, "borderWidth": attributes.contentBorderWidth, "borderColor": attributes.contentBorderColor}}
						attributeKeys={{"borderType": "contentBorderType", "borderWidth": "contentBorderWidth", "borderColor": "contentBorderColor"}}
						setAttributes={setAttributes}
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.contentBorderRadius }
						attributesKey={ 'contentBorderRadius' }
						setAttributes={ setAttributes }
					/>
				</PanelBodySettings>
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
					{attributes.titleSeparator && <Fragment>
						<RangeControl
							label={ __( 'Separator Width (px)', 'htmega-addons' ) }
							value={ attributes.titleSeparatorWidth }
							onChange={ ( space ) => setAttributes( { titleSeparatorWidth: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 200 }
						/>
						<RangeControl
							label={ __( 'Separator Height (px)', 'htmega-addons' ) }
							value={ attributes.titleSeparatorHeight }
							onChange={ ( space ) => setAttributes( { titleSeparatorHeight: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 50 }
						/>
						<DimensionsControl 
							responsive={true}
							label={ __('Separator Margin', 'htmega-addons') }
							dimensions={ attributes.titleSeparatorMargin }
							attributesKey={ 'titleSeparatorMargin' }
							setAttributes={ setAttributes }
						/>
					</Fragment>}
				</PanelBodySettings>}
				{attributes.showTitle && <PanelBodySettings title={__('Title Highlighted Text', 'htmega-addons')}>
					<ColorControl
						label={__("Color", 'htmega-addons')}
						color={attributes.highlightedColor}
						onChangeColor={(color) => setAttributes({
							highlightedColor: color
						})}
						reset={
							defaults.highlightedColor.default !== attributes.highlightedColor
						}
						onReset={() => setAttributes({
							highlightedColor: defaults.highlightedColor.default
						})}
					/>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.highlightedFontSize }
							onChange={ ( size ) => setAttributes( { highlightedFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.highlightedFontWeight}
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
							onChange={(value) => setAttributes({ highlightedFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.highlightedFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ highlightedFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.highlightedFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ highlightedFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.highlightedFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ highlightedFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.highlightedFontLineHeight }
							onChange={ ( height ) => setAttributes( { highlightedFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.highlightedFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { highlightedFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
				</PanelBodySettings>}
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
					{attributes.subTitleSeparator && <Fragment>
						<RangeControl
							label={ __( 'Separator Width (px)', 'htmega-addons' ) }
							value={ attributes.subTitleSeparatorWidth }
							onChange={ ( space ) => setAttributes( { subTitleSeparatorWidth: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 200 }
						/>
						<RangeControl
							label={ __( 'Separator Height (px)', 'htmega-addons' ) }
							value={ attributes.subTitleSeparatorHeight }
							onChange={ ( space ) => setAttributes( { subTitleSeparatorHeight: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 50 }
						/>
						<DimensionsControl 
							responsive={true}
							label={ __('Separator Margin', 'htmega-addons') }
							dimensions={ attributes.subTitleSeparatorMargin }
							attributesKey={ 'subTitleSeparatorMargin' }
							setAttributes={ setAttributes }
						/>
					</Fragment>}
				</PanelBodySettings>}
				{attributes.showDescription && <PanelBodySettings title={__('Description', 'htmega-addons')}>
					<ColorControl
						label={__("Color", 'htmega-addons')}
						color={attributes.descriptionColor}
						onChangeColor={(color) => setAttributes({
							descriptionColor: color
						})}
						reset={
							defaults.descriptionColor.default !== attributes.descriptionColor
						}
						onReset={() => setAttributes({
							descriptionColor: defaults.descriptionColor.default
						})}
					/>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.descriptionFontSize }
							onChange={ ( size ) => setAttributes( { descriptionFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.descriptionFontWeight}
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
							onChange={(value) => setAttributes({ descriptionFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.descriptionFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ descriptionFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.descriptionFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ descriptionFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.descriptionFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ descriptionFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.descriptionFontLineHeight }
							onChange={ ( height ) => setAttributes( { descriptionFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.descriptionFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { descriptionFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.descriptionMargin }
						attributesKey={ 'descriptionMargin' }
						setAttributes={ setAttributes }
					/>
					{attributes.descriptionSeparator && <Fragment>
						<RangeControl
							label={ __( 'Separator Width (px)', 'htmega-addons' ) }
							value={ attributes.descriptionSeparatorWidth }
							onChange={ ( space ) => setAttributes( { descriptionSeparatorWidth: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 200 }
						/>
						<RangeControl
							label={ __( 'Separator Height (px)', 'htmega-addons' ) }
							value={ attributes.descriptionSeparatorHeight }
							onChange={ ( space ) => setAttributes( { descriptionSeparatorHeight: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 50 }
						/>
						<DimensionsControl 
							responsive={true}
							label={ __('Separator Margin', 'htmega-addons') }
							dimensions={ attributes.descriptionSeparatorMargin }
							attributesKey={ 'descriptionSeparatorMargin' }
							setAttributes={ setAttributes }
						/>
					</Fragment>}
				</PanelBodySettings>}
				{attributes.showPlaceholder && <PanelBodySettings title={__('Placeholder', 'htmega-addons')}>
					<ColorControl
						label={__("Color", 'htmega-addons')}
						color={attributes.placeholderColor}
						onChangeColor={(color) => setAttributes({
							placeholderColor: color
						})}
						reset={
							defaults.placeholderColor.default !== attributes.placeholderColor
						}
						onReset={() => setAttributes({
							placeholderColor: defaults.placeholderColor.default
						})}
					/>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.placeholderFontSize }
							onChange={ ( size ) => setAttributes( { placeholderFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 200 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.placeholderFontWeight}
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
							onChange={(value) => setAttributes({ placeholderFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.placeholderFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ placeholderFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.placeholderFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ placeholderFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.placeholderFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ placeholderFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.placeholderFontLineHeight }
							onChange={ ( height ) => setAttributes( { placeholderFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.placeholderFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { placeholderFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.placeholderMargin }
						attributesKey={ 'placeholderMargin' }
						setAttributes={ setAttributes }
					/>
					<ToggleControl
						label={ __('Stroke', 'htmega-addons') }
						checked={ attributes.placeholderStroke }
						onChange={ () => setAttributes({placeholderStroke: !attributes.placeholderStroke}) }
					/>
					{attributes.placeholderStroke && <Fragment>
						<ColorControl
							label={__("Stroke Color", 'htmega-addons')}
							color={attributes.placeholderStrokeColor}
							onChangeColor={(color) => setAttributes({
								placeholderStrokeColor: color
							})}
							reset={
								defaults.placeholderStrokeColor.default !== attributes.placeholderStrokeColor
							}
							onReset={() => setAttributes({
								placeholderStrokeColor: defaults.placeholderStrokeColor.default
							})}
						/>
						<RangeControl
							label={ __( 'Stroke Width (px)', 'htmega-addons' ) }
							value={ attributes.placeholderStrokeWidth }
							onChange={ ( space ) => setAttributes( { placeholderStrokeWidth: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 10 }
						/>
					</Fragment>}
				</PanelBodySettings>}
			</InspectorStyleControls>
		</Fragment>
	);
}

export default Inspector;
