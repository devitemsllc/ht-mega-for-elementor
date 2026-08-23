/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment, useState } from '@wordpress/element';
import {
	TextControl, 
	SelectControl,
	Button,
	ToggleControl,
	RangeControl,
	TextareaControl
} from '@wordpress/components';

/**
 * Internal dependencies
 */
import blockJson from './block.json'; 
import {
	Alignment,
	InspectorTabsControl,
	InspectorGeneralControls,
	InspectorStyleControls,
	PanelBodySettings,
	DimensionsControl,
	MediaUploadControl,
	TabsControl,
	TabsContent,
	PopoverControl,
	RepeaterControl,
	BorderControl,
	ColorControl,
	ShadowControl,
	IconControl

} from "../../components";

import {HTML_TAGS} from '../../constants'

/**
 * Inspector controls
 */
const Inspector = ({ attributes, setAttributes }) => {

	const {teamStyle, nameTag, showBio, newTab, noFollow, image, name, designation, bio, socials} = attributes;

	const [ activeClass, setActiveClass ] = useState( attributes?.socials?.length - 1 );

	const defaults = blockJson?.attributes;
	/* Add Social*/
	const handleAddSocial = () => {
		const socials = [...attributes?.socials];
		socials.push({
			label: __('Facebook', 'htmega-addons'),
			icon: "fa fa-facebook",
			link: "#"
		});
		setAttributes({socials});
		setActiveClass(socials.length - 1);
	};

	/* Remove Social */
	const handleRemoveSocial = (index) => {
		const socials = [...attributes?.socials];
		socials.splice(index, 1);
		setAttributes({socials});
	};

	/* Social data update */
	const handleDataChange = (newValue, dataKey, index) => {
		const updatedSocials = attributes.socials.map((item, i) =>
			i === index ? {
				...item,
				[dataKey]: newValue,
			}
			: item
		);
		setAttributes({socials: updatedSocials});
	}

	/* Repeater Item hideShow manager */
	const handleHideShow = ( event, index ) => {
		if( index === activeClass ){
			setActiveClass( false );
		}else{
			setActiveClass( index );
		}
	};

	const socialsList = socials?.map((social, index) => {
		return <RepeaterControl key={index} index={index} isActive={activeClass === index} title={social?.label} handleActive={handleHideShow} handleRemove={handleRemoveSocial}>
			<TextControl
				label={__( 'Label', 'htmega-addons' )}
				value={social?.label}
				onChange={( newValue ) => handleDataChange(newValue, 'label', index)}
			/>
			<IconControl
				label={__('Icon','htmega-addons') }
				onReset={() => handleDataChange('fa fa-facebook', 'icon', index)}
				value={social?.icon}
				onChange={(icon) => handleDataChange(icon, 'icon', index)}
			/>
			<TextControl
				value={ social?.link }
				placeholder={__('https://facebook.com', 'htmega-addons')}
				onChange={(newValue) => handleDataChange(newValue, 'link', index)}
			/>
		</RepeaterControl>
	});

	return (
		<Fragment>
			<InspectorTabsControl tabs={['general','styles']} />

			<InspectorGeneralControls>

				<PanelBodySettings title={ __( "Information", 'htmega-addons' ) } initialOpen={ true }>
					<MediaUploadControl 
						title={__('Choose Image', 'htmega-addons')}
						ImageData={image}
						onChange={(value) => setAttributes({image: value})}
					/>
					<TextControl 
						label={__('Name', 'htmega-addons')}
						value={name}
						onChange={(value) => setAttributes({name: value})}
					/>
					<TextControl 
						label={__('Designation', 'htmega-addons')}
						value={designation}
						onChange={(value) => setAttributes({designation: value})}
					/>
					{showBio && <TextareaControl 
						label={__('Bio', 'htmega-addons')}
						value={bio}
						onChange={(value) => setAttributes({bio: value})}
					/>}
				</PanelBodySettings>
				<PanelBodySettings title={ __( "Socials", 'htmega-addons' ) }>
					{socialsList}
					<Button
						variant="secondary"
						icon="plus-alt2"
						onClick={handleAddSocial}
					>
						{__('Add Social', 'htmega-addons') }
					</Button>
				</PanelBodySettings>

				<PanelBodySettings title={ __( "Settings", 'htmega-addons' ) }>
					<SelectControl
						label={__('Style', 'htmega-addons')}
						value={teamStyle}
						options={[
							{label: __("Style One",'htmega-addons'), value: 1},
							{label: __("Style Two",'htmega-addons'), value: 2},
							{label: __("Style Three",'htmega-addons'), value: 3},
							{label: __("Style Four",'htmega-addons'), value: 4},
							{label: __("Style Five",'htmega-addons'), value: 5},
						]}
						onChange={(value) => setAttributes({teamStyle: value})}
					/>
					<SelectControl
						label={__('Title Tag', 'htmega-addons')}
						value={nameTag}
						options={HTML_TAGS}
						onChange={(value) => setAttributes({nameTag: value})}
					/>
					<ToggleControl
						label={__('Show Bio', 'htmega-addons')}
						checked={showBio}
						onChange={() => setAttributes({showBio: !showBio})}
					/>
					<ToggleControl
						label={__('Open In New Tab', 'htmega-addons')}
						checked={newTab}
						onChange={() => setAttributes({newTab: !newTab})}
						help="Open social link in new tab."
					/>
					<ToggleControl
						label={__('Add No Follow', 'htmega-addons')}
						checked={noFollow}
						onChange={() => setAttributes({noFollow: !noFollow})}
						help="Add no follow in social link."
					/>
				</PanelBodySettings>

			</InspectorGeneralControls>

			<InspectorStyleControls>
				<PanelBodySettings title={ __( "Main Area", 'htmega-addons' ) } initialOpen={ true }>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.teamMargin }
						attributesKey={ 'teamMargin' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.teamPadding }
						attributesKey={ 'teamPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.teamBorderRadius }
						attributesKey={ 'teamBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="teamContainer" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.teamBgColor}
								gradient={attributes.teamBgGradient || true}
								onChangeColor={(color) => setAttributes({
									teamBgColor: color,
									teamBgGradient: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									teamBgColor: 'transparent',
									teamBgGradient: gradient
								})}
								reset={
									defaults.teamBgColor.default !== attributes.teamBgColor
									|| defaults.teamBgGradient.default !== attributes.teamBgGradient
								}
								onReset={() => setAttributes({
									teamBgColor: defaults.teamBgColor.default,
									teamBgGradient: defaults.teamBgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.teamBorderType, "borderWidth": attributes.teamBorderWidth, "borderColor": attributes.teamBorderColor}}
								attributeKeys={{"borderType": "teamBorderType", "borderWidth": "teamBorderWidth", "borderColor": "teamBorderColor"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.teamShadow}
								attributesKey="teamShadow"
								setAttributes={setAttributes}
								reset={defaults.teamShadow.default.color !== attributes.teamShadow.color}
								onReset={() => setAttributes({teamShadow: defaults.teamShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.teamBgColorHover}
								gradient={attributes.teamBgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									teamBgColorHover: color,
									teamBgGradientHover: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									teamBgColorHover: 'transparent',
									teamBgGradientHover: gradient
								})}
								reset={
									defaults.teamBgColorHover.default !== attributes.teamBgColorHover
									|| defaults.teamBgGradientHover.default !== attributes.teamBgGradientHover
								}
								onReset={() => setAttributes({
									teamBgColorHover: defaults.teamBgColorHover.default,
									teamBgGradientHover: defaults.teamBgGradientHover.default
								})}
							/>
							{attributes.teamBorderType !== '' && attributes.teamBorderType !== 'none' && <ColorControl
								label={__("Border Color", 'htmega-addons')}
								color={attributes.teamBorderColorHover}
								onChangeColor={(color) => setAttributes({ teamBorderColorHover: color })}
								reset={defaults.teamBorderColorHover.default !== attributes.teamBorderColorHover}
								onReset={() => setAttributes({ teamBorderColorHover: defaults.teamBorderColorHover.default })}
							/>}
							<ShadowControl
								value={attributes.teamShadowHover}
								attributesKey="teamShadowHover"
								setAttributes={setAttributes}
								reset={defaults.teamShadowHover.default.color !== attributes.teamShadowHover.color}
								onReset={() => setAttributes({teamShadowHover: defaults.teamShadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>
				<PanelBodySettings title={ __( "Thumbnail", 'htmega-addons' ) }>
					<ColorControl
						label={__("Background Color", 'htmega-addons')}
						color={attributes.thumbnailBgColor}
						gradient={attributes.thumbnailBgGradient || true}
						onChangeColor={(color) => setAttributes({
							thumbnailBgColor: color,
							thumbnailBgGradient: 'none'
						})}
						onChangeGradient={(gradient) => setAttributes({
							thumbnailBgColor: 'transparent',
							thumbnailBgGradient: gradient
						})}
						reset={
							defaults.thumbnailBgColor.default !== attributes.thumbnailBgColor
							|| defaults.thumbnailBgGradient.default !== attributes.thumbnailBgGradient
						}
						onReset={() => setAttributes({
							thumbnailBgColor: defaults.thumbnailBgColor.default,
							thumbnailBgGradient: defaults.thumbnailBgGradient.default
						})}
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.thumbnailMargin }
						attributesKey={ 'thumbnailMargin' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.thumbnailPadding }
						attributesKey={ 'thumbnailPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.thumbnailBorderRadius }
						attributesKey={ 'thumbnailBorderRadius' }
						setAttributes={ setAttributes }
					/>
				</PanelBodySettings>
				<PanelBodySettings title={ __( "Content Area", 'htmega-addons' ) }>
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
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.contentPadding }
						attributesKey={ 'contentPadding' }
						setAttributes={ setAttributes }
					/>
					<Alignment.InspectorControls 
                        label = { __('Content Alignment','htmega-addons') } 
                        attribute = { 'contentAlignment' }
                        justified = { true }
                    />
				</PanelBodySettings>
				<PanelBodySettings title={ __( "Name", 'htmega-addons' ) }>
					<ColorControl
						label={__("Color", 'htmega-addons')}
						color={attributes.nameColor}
						onChangeColor={(color) => setAttributes({
							nameColor: color
						})}
						reset={
							defaults.nameColor.default !== attributes.nameColor
						}
						onReset={() => setAttributes({
							nameColor: defaults.nameColor.default,
						})}
					/>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.nameFontSize }
							onChange={ ( size ) => setAttributes( { nameFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.nameFontWeight}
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
							onChange={(value) => setAttributes({ nameFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.nameFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ nameFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.nameFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ nameFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.nameFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ nameFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.nameFontLineHeight }
							onChange={ ( height ) => setAttributes( { nameFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.nameFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { nameFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.nameMargin }
						attributesKey={ 'nameMargin' }
						setAttributes={ setAttributes }
					/>
				</PanelBodySettings>
				<PanelBodySettings title={ __( "Designation", 'htmega-addons' ) }>
					<ColorControl
						label={__("Color", 'htmega-addons')}
						color={attributes.designationColor}
						onChangeColor={(color) => setAttributes({
							designationColor: color
						})}
						reset={
							defaults.designationColor.default !== attributes.designationColor
						}
						onReset={() => setAttributes({
							designationColor: defaults.designationColor.default,
						})}
					/>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.designationFontSize }
							onChange={ ( size ) => setAttributes( { designationFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.designationFontWeight}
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
							onChange={(value) => setAttributes({ designationFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.designationFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ designationFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.designationFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ designationFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.designationFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ designationFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.designationFontLineHeight }
							onChange={ ( height ) => setAttributes( { designationFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.designationFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { designationFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.designationMargin }
						attributesKey={ 'designationMargin' }
						setAttributes={ setAttributes }
					/>
				</PanelBodySettings>
				{attributes.showBio && <PanelBodySettings title={ __( "Bio", 'htmega-addons' ) }>
					<ColorControl
						label={__("Color", 'htmega-addons')}
						color={attributes.bioColor}
						onChangeColor={(color) => setAttributes({
							bioColor: color
						})}
						reset={
							defaults.bioColor.default !== attributes.bioColor
						}
						onReset={() => setAttributes({
							bioColor: defaults.bioColor.default,
						})}
					/>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.bioFontSize }
							onChange={ ( size ) => setAttributes( { bioFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.bioFontWeight}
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
							onChange={(value) => setAttributes({ bioFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.bioFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ bioFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.bioFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ bioFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.bioFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ bioFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.bioFontLineHeight }
							onChange={ ( height ) => setAttributes( { bioFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.bioFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { bioFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.bioMargin }
						attributesKey={ 'bioMargin' }
						setAttributes={ setAttributes }
					/>
				</PanelBodySettings>}
				<PanelBodySettings title={ __( "Social Area", 'htmega-addons' ) }>
					<ColorControl
						label={__("Background Color", 'htmega-addons')}
						color={attributes.socialBgColor}
						gradient={attributes.socialBgGradient || true}
						onChangeColor={(color) => setAttributes({
							socialBgColor: color,
							socialBgGradient: 'none'
						})}
						onChangeGradient={(gradient) => setAttributes({
							socialBgColor: 'transparent',
							socialBgGradient: gradient
						})}
						reset={
							defaults.socialBgColor.default !== attributes.socialBgColor
							|| defaults.socialBgGradient.default !== attributes.socialBgGradient
						}
						onReset={() => setAttributes({
							socialBgColor: defaults.socialBgColor.default,
							socialBgGradient: defaults.socialBgGradient.default
						})}
					/>
					<BorderControl
						values={{"borderType": attributes.socialBorderType, "borderWidth": attributes.socialBorderWidth, "borderColor": attributes.socialBorderColor}}
						attributeKeys={{"borderType": "socialBorderType", "borderWidth": "socialBorderWidth", "borderColor": "socialBorderColor"}}
						setAttributes={setAttributes}
					/>
					<RangeControl
						label={ __('Gap','htmega-addons') }
						value={attributes.socialGap}
						onChange={(value) => setAttributes({socialGap: value})}
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.socialPadding }
						attributesKey={ 'socialPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.socialBorderRadius }
						attributesKey={ 'socialBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<Alignment.InspectorControls 
                        label= { __('Social Alignment','htmega-addons') } 
                        attribute= { 'socialAlignment' }
                        justified= { true }
                    />
				</PanelBodySettings>
				<PanelBodySettings title={ __( "Social Icon", 'htmega-addons' ) }>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.socialIconBorderRadius }
						attributesKey={ 'socialIconBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<RangeControl
						label={ __('Icon Size','htmega-addons') }
						value={attributes.socialIconFontSize}
						onChange={(value) => setAttributes({socialIconFontSize: value})}
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<RangeControl
						label={ __('Icon Box Width/Height','htmega-addons') }
						value={attributes.socialIconSize}
						onChange={(value) => setAttributes({socialIconSize: value})}
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					
					<TabsControl name="teamContainer" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.socialIconColor}
								onChangeColor={(color) => setAttributes({
									socialIconColor: color
								})}
								reset={
									defaults.socialIconColor.default !== attributes.socialIconColor
								}
								onReset={() => setAttributes({
									socialIconColor: defaults.socialIconColor.default
								})}
							/>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.socialIconBgColor}
								gradient={attributes.socialIconBgGradient || true}
								onChangeColor={(color) => setAttributes({
									socialIconBgColor: color,
									socialIconBgGradient: defaults.socialIconBgGradient.default
								})}
								onChangeGradient={(gradient) => setAttributes({
									socialIconBgColor: 'transparent',
									socialIconBgGradient: gradient
								})}
								reset={
									defaults.socialIconBgColor.default !== attributes.socialIconBgColor
									|| defaults.socialIconBgGradient.default !== attributes.socialIconBgGradient
								}
								onReset={() => setAttributes({
									socialIconBgColor: defaults.socialIconBgColor.default,
									socialIconBgGradient: defaults.socialIconBgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.socialIconBorderType, "borderWidth": attributes.socialIconBorderWidth, "borderColor": attributes.socialIconBorderColor}}
								attributeKeys={{"borderType": "socialIconBorderType", "borderWidth": "socialIconBorderWidth", "borderColor": "socialIconBorderColor"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.socialIconShadow}
								attributesKey="socialIconShadow"
								setAttributes={setAttributes}
								reset={defaults.socialIconShadow.default.color !== attributes.socialIconShadow.color}
								onReset={() => setAttributes({socialIconShadow: defaults.socialIconShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.socialIconColorHover}
								onChangeColor={(color) => setAttributes({
									socialIconColorHover: color
								})}
								reset={
									defaults.socialIconColorHover.default !== attributes.socialIconColorHover
								}
								onReset={() => setAttributes({
									socialIconColorHover: defaults.socialIconColorHover.default
								})}
							/>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.socialIconBgColorHover}
								gradient={attributes.socialIconBgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									socialIconBgColorHover: color,
									socialIconBgGradientHover: defaults.socialIconBgGradientHover.default
								})}
								onChangeGradient={(gradient) => setAttributes({
									socialIconBgColorHover: 'transparent',
									socialIconBgGradientHover: gradient
								})}
								reset={
									defaults.socialIconBgColorHover.default !== attributes.socialIconBgColorHover
									|| defaults.socialIconBgGradientHover.default !== attributes.socialIconBgGradientHover
								}
								onReset={() => setAttributes({
									socialIconBgColorHover: defaults.socialIconBgColorHover.default,
									socialIconBgGradientHover: defaults.socialIconBgGradientHover.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.socialIconBorderTypeHover, "borderWidth": attributes.socialIconBorderWidthHover, "borderColor": attributes.socialIconBorderColorHover}}
								attributeKeys={{"borderType": "socialIconBorderTypeHover", "borderWidth": "socialIconBorderWidthHover", "borderColor": "socialIconBorderColorHover"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.socialIconShadowHover}
								attributesKey="socialIconShadowHover"
								setAttributes={setAttributes}
								reset={defaults.socialIconShadowHover.default.color !== attributes.socialIconShadowHover.color}
								onReset={() => setAttributes({socialIconShadowHover: defaults.socialIconShadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>
			</InspectorStyleControls>

		</Fragment>
	);

}

export default Inspector;
