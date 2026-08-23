/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment, useState } from '@wordpress/element';
import {  
	SelectControl,
	Button,
	ToggleControl,
	RangeControl,
	TextControl
} from '@wordpress/components';
import { dispatch, select } from '@wordpress/data';
import { createBlock } from '@wordpress/blocks';

/**
 * Internal dependencies
 */
import blockJson from './block.json'; 
import {
	InspectorTabsControl,
	InspectorGeneralControls,
	InspectorStyleControls,
	PanelBodySettings,
	Alignment,
	DimensionsControl,
	TabsControl,
	TabsContent,
	PopoverControl,
	RepeaterControl,
	BorderControl,
	ColorControl,
	ShadowControl,
	IconControl
} from "../../components";

/**
 * Inspector controls
 */
const Inspector = ({ attributes, setAttributes, clientId, resetTabOrder }) => {
	const defaults = blockJson.attributes;

	const [ activeClass, setActiveClass ] = useState( false );

	const { getBlockOrder, getBlock } = select( 'core/block-editor' );
	const { insertBlock, removeBlock, updateBlockAttributes } = dispatch( 'core/block-editor' );

	const handleAddNewTab = ( ) => {
		const newTab = createBlock('htmega/tab-content');
		insertBlock(newTab, undefined, clientId) ;
	
		setAttributes({tabs: [...attributes.tabs, {icon: 'fa fa-cog', label: 'New Tab'}], tabActive: attributes.tabs.length})
		resetTabOrder(attributes.tabs.length)
	};
	const handleRemoveTab = (index) => {
		const childBlocks = getBlockOrder( clientId );
		removeBlock( childBlocks[index], false );
		setAttributes({tabs: attributes.tabs.filter((item, idx) => idx !== index), tabActive: 0})
		resetTabOrder(0)
	};

	/* Brand data update */
	const handleDataChange = (newValue, dataKey, index) => {
		const updatedTabs = attributes.tabs.map((item, i) =>
			i === index ? {
				...item,
				[dataKey]: newValue,
			}
			: item
		);
		setAttributes({tabs: updatedTabs});
	}

	/* Repeater Item hideShow manager */
	const handleHideShow = (event, index) => {
		if(index === activeClass){
			setActiveClass(false);
		}else{
			setActiveClass(index);
		}
	};

	const handleActiveTab = (value) => {
		setAttributes({activeTab: +value})
		const block = getBlock( clientId );
		for ( let i = 0; i < block.innerBlocks.length; i++ ) {
			updateBlockAttributes(block.innerBlocks[i].clientId, {
				activeTab: +value
			});
		}
	}

	return (
		<Fragment>
			<InspectorTabsControl tabs={['general','styles']} />

			<InspectorGeneralControls>

				<PanelBodySettings title={ __( "Tab Items", 'htmega-addons' ) } initialOpen={ true }>
					{attributes?.tabs?.map((tab, index) => {
						return <RepeaterControl key={ index } index={index} isActive={activeClass === index} title={tab.label} handleActive={handleHideShow} handleRemove={handleRemoveTab}>
							<TextControl
								label={ __( 'Title', 'htmega-addons' ) }
								className="htmega__marker-title"
								placeholder={ __('Title', 'htmega-addons') }
								value={ tab.label }
								onChange={(newValue) => handleDataChange(newValue, 'label', index)}
							/>
							<IconControl
								label={__('Icon','htmega-addons') }
								onReset={() => handleDataChange('', 'icon', index)}
								value={tab?.icon}
								onChange={(icon) => handleDataChange(icon, 'icon', index)}
							/>
						</RepeaterControl>
					})}
					<Button
						variant="secondary"
						icon="plus-alt2"
						onClick={ handleAddNewTab }
					>
						{ __( 'Add New Item', 'htmega-addons' ) }
					</Button>
				</PanelBodySettings>

				<PanelBodySettings title={__("Settings", 'htmega-addons')}>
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
						label={__('Active Tab', 'htmega-addons')}
						value={attributes.activeTab}
						options={attributes.tabs}
						onChange={(value) => handleActiveTab(value)}
						help={__('This option will be applied on the frontend.', 'htmega-addons')}
					/>
					<ToggleControl
						label={__('Hide Icon', 'htmega-addons')}
						checked={attributes.hideIcon}
						onChange={() => setAttributes({hideIcon: !attributes.hideIcon})}
					/>
					<Alignment.InspectorControls
						label={__('Nav Alignment', 'htmega-addons')}
						options="flex"
						value={attributes.navAlignment}
						onChange={(value) => setAttributes({navAlignment: value})}
					/>
					<Alignment.InspectorControls
						label={__('Nav Text Alignment', 'htmega-addons')}
						options="flex"
						value={attributes.navTextAlignment}
						onChange={(value) => setAttributes({navTextAlignment: value})}
					/>
				</PanelBodySettings>

			</InspectorGeneralControls>

			<InspectorStyleControls>

				<PanelBodySettings title={__("Tabs Menu", 'htmega-addons')} initialOpen={true}>
					<ColorControl
						label="Background Color"
						color={attributes.navBgColor}
						gradient={attributes.navBgGradient || true}
						onChangeColor={(color) => setAttributes({ 
							navBgColor: color,
							navBgGradient: defaults.navBgGradient.default
						})}
						onChangeGradient={(gradient) => setAttributes({ 
							navBgColor: defaults.navBgColor.default,
							navBgGradient: gradient
						})}
						reset={
							defaults.navBgColor.default !== attributes.navBgColor
							|| defaults.navBgGradient.default !== attributes.navBgGradient
						}
						onReset={() => setAttributes({
							navBgColor: defaults.navBgColor.default,
							navBgGradient: defaults.navBgGradient.default
						})}
					/>
					<RangeControl
						label={ __( 'Gap Between Item\'s', 'htmega-addons' ) }
						value={ attributes.navItemGap }
						onChange={ ( gap ) => setAttributes( { navItemGap: gap } ) }
						min={ 0 }
						step={ 1 }
						max={ 100 }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.navPadding }
						attributesKey={ 'navPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.navMargin }
						attributesKey={ 'navMargin' }
						setAttributes={ setAttributes }
					/>
					<BorderControl
						values={{"borderType": attributes.navBorderType, "borderWidth": attributes.navBorderWidth, "borderColor": attributes.navBorderColor}}
						attributeKeys={{"borderType": "navBorderType", "borderWidth": "navBorderWidth", "borderColor": "navBorderColor"}}
						setAttributes={setAttributes}
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.navBorderRadius }
						attributesKey={ 'navBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<ShadowControl
						value={attributes.navShadow}
						attributesKey="navShadow"
						setAttributes={setAttributes}
						reset={defaults.navShadow.default.color !== attributes.navShadow.color}
						onReset={() => setAttributes({navShadow: defaults.navShadow.default})}
					/>
				</PanelBodySettings>

				<PanelBodySettings title={__("Menu Item", 'htmega-addons')}>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.navTitleFontSize }
							onChange={ ( size ) => setAttributes( { navTitleFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.navTitleFontWeight}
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
							onChange={(value) => setAttributes({ navTitleFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.navTitleFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ navTitleFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.navTitleFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ navTitleFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.navTitleFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ navTitleFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.navTitleFontLineHeight }
							onChange={ ( height ) => setAttributes( { navTitleFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.navTitleFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { navTitleFontLetterSpacing: space } ) }
							min={ 0 }
							step={ 0.1 }
							max={ 100 }
						/>
					</PopoverControl>
					{!attributes.hideIcon && <RangeControl
						label={ __( 'Gap Between Icon & Title', 'htmega-addons' ) }
						value={ attributes.navTitleItemGap }
						onChange={ ( gap ) => setAttributes( { navTitleItemGap: gap } ) }
						min={ 0 }
						step={ 1 }
						max={ 100 }
					/>}
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.navTitlePadding }
						attributesKey={ 'navTitlePadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.navTitleMargin }
						attributesKey={ 'navTitleMargin' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.navTitleBorderRadius }
						attributesKey={ 'navTitleBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="navTitle" tabs={[ 'normal', 'active' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label="Color"
								color={attributes.navTitleColor}
								onChangeColor={(color) => setAttributes({ 
									navTitleColor: color
								})}
								reset={
									defaults.navTitleColor.default !== attributes.navTitleColor
								}
								onReset={() => setAttributes({
									navTitleColor: defaults.navTitleColor.default
								})}
							/>
							<ColorControl
								label="Background Color"
								color={attributes.navTitleBgColor}
								gradient={attributes.navTitleBgGradient || true}
								onChangeColor={(color) => setAttributes({ 
									navTitleBgColor: color,
									navTitleBgGradient: defaults.navTitleBgGradient.default
								})}
								onChangeGradient={(gradient) => setAttributes({ 
									navTitleBgColor: defaults.navTitleBgColor.default,
									navTitleBgGradient: gradient
								})}
								reset={
									defaults.navTitleBgColor.default !== attributes.navTitleBgColor
									|| defaults.navTitleBgGradient.default !== attributes.navTitleBgGradient
								}
								onReset={() => setAttributes({
									navTitleBgColor: defaults.navTitleBgColor.default,
									navTitleBgGradient: defaults.navTitleBgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.navTitleBorderType, "borderWidth": attributes.navTitleBorderWidth, "borderColor": attributes.navTitleBorderColor}}
								attributeKeys={{"borderType": "navTitleBorderType", "borderWidth": "navTitleBorderWidth", "borderColor": "navTitleBorderColor"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.navTitleShadow}
								attributesKey="navTitleShadow"
								setAttributes={setAttributes}
								reset={defaults.navTitleShadow.default.color !== attributes.navTitleShadow.color}
								onReset={() => setAttributes({navTitleShadow: defaults.navTitleShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='active'>
							<ColorControl
								label="Color"
								color={attributes.navTitleColorHover}
								onChangeColor={(color) => setAttributes({ 
									navTitleColorHover: color
								})}
								reset={
									defaults.navTitleColorHover.default !== attributes.navTitleColorHover
								}
								onReset={() => setAttributes({
									navTitleColorHover: defaults.navTitleColorHover.default
								})}
							/>
							<ColorControl
								label="Background Color"
								color={attributes.navTitleBgColorHover}
								gradient={attributes.navTitleBgGradientHover || true}
								onChangeColor={(color) => setAttributes({ 
									navTitleBgColorHover: color,
									navTitleBgGradientHover: defaults.navTitleBgGradientHover.default
								})}
								onChangeGradient={(gradient) => setAttributes({ 
									navTitleBgColorHover: defaults.navTitleBgColorHover.default,
									navTitleBgGradientHover: gradient
								})}
								reset={
									defaults.navTitleBgColorHover.default !== attributes.navTitleBgColorHover
									|| defaults.navTitleBgGradientHover.default !== attributes.navTitleBgGradientHover
								}
								onReset={() => setAttributes({
									navTitleBgColorHover: defaults.navTitleBgColorHover.default,
									navTitleBgGradientHover: defaults.navTitleBgGradientHover.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.navTitleBorderTypeHover, "borderWidth": attributes.navTitleBorderWidthHover, "borderColor": attributes.navTitleBorderColorHover}}
								attributeKeys={{"borderType": "navTitleBorderTypeHover", "borderWidth": "navTitleBorderWidthHover", "borderColor": "navTitleBorderColorHover"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.navTitleShadowHover}
								attributesKey="navTitleShadowHover"
								setAttributes={setAttributes}
								reset={defaults.navTitleShadowHover.default.color !== attributes.navTitleShadowHover.color}
								onReset={() => setAttributes({navTitleShadowHover: defaults.navTitleShadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>

				{!attributes.hideIcon && <PanelBodySettings title={__("Icon", 'htmega-addons')}>
					<RangeControl
						label={ __( 'Width (px)', 'htmega-addons' ) }
						value={ attributes.navIconWidth }
						onChange={ ( gap ) => setAttributes( { navIconWidth: gap } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<RangeControl
						label={ __( 'Height (px)', 'htmega-addons' ) }
						value={ attributes.navIconHeight }
						onChange={ ( gap ) => setAttributes( { navIconHeight: gap } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<RangeControl
						label={ __( 'Icon Font Size (px)', 'htmega-addons' ) }
						value={ attributes.navIconSize }
						onChange={ ( gap ) => setAttributes( { navIconSize: gap } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.navIconBorderRadius }
						attributesKey={ 'navIconBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="navIcon" tabs={[ 'normal', 'active' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label="Color"
								color={attributes.navIconColor}
								onChangeColor={(color) => setAttributes({ 
									navIconColor: color
								})}
								reset={
									defaults.navIconColor.default !== attributes.navIconColor
								}
								onReset={() => setAttributes({
									navIconColor: defaults.navIconColor.default
								})}
							/>
							<ColorControl
								label="Background Color"
								color={attributes.navIconBgColor}
								gradient={attributes.navIconBgGradient || true}
								onChangeColor={(color) => setAttributes({ 
									navIconBgColor: color,
									navIconBgGradient: defaults.navIconBgGradient.default
								})}
								onChangeGradient={(gradient) => setAttributes({ 
									navIconBgColor: defaults.navIconBgColor.default,
									navIconBgGradient: gradient
								})}
								reset={
									defaults.navIconBgColor.default !== attributes.navIconBgColor
									|| defaults.navIconBgGradient.default !== attributes.navIconBgGradient
								}
								onReset={() => setAttributes({
									navIconBgColor: defaults.navIconBgColor.default,
									navIconBgGradient: defaults.navIconBgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.navIconBorderType, "borderWidth": attributes.navIconBorderWidth, "borderColor": attributes.navIconBorderColor}}
								attributeKeys={{"borderType": "navIconBorderType", "borderWidth": "navIconBorderWidth", "borderColor": "navIconBorderColor"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.navIconShadow}
								attributesKey="navIconShadow"
								setAttributes={setAttributes}
								reset={defaults.navIconShadow.default.color !== attributes.navIconShadow.color}
								onReset={() => setAttributes({navIconShadow: defaults.navIconShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='active'>
							<ColorControl
								label="Color"
								color={attributes.navIconColorHover}
								onChangeColor={(color) => setAttributes({ 
									navIconColorHover: color
								})}
								reset={
									defaults.navIconColorHover.default !== attributes.navIconColorHover
								}
								onReset={() => setAttributes({
									navIconColorHover: defaults.navIconColorHover.default
								})}
							/>
							<ColorControl
								label="Background Color"
								color={attributes.navIconBgColorHover}
								gradient={attributes.navIconBgGradientHover || true}
								onChangeColor={(color) => setAttributes({ 
									navIconBgColorHover: color,
									navIconBgGradientHover: defaults.navIconBgGradientHover.default
								})}
								onChangeGradient={(gradient) => setAttributes({ 
									navIconBgColorHover: defaults.navIconBgColorHover.default,
									navIconBgGradientHover: gradient
								})}
								reset={
									defaults.navIconBgColorHover.default !== attributes.navIconBgColorHover
									|| defaults.navIconBgGradientHover.default !== attributes.navIconBgGradientHover
								}
								onReset={() => setAttributes({
									navIconBgColorHover: defaults.navIconBgColorHover.default,
									navIconBgGradientHover: defaults.navIconBgGradientHover.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.navIconBorderTypeHover, "borderWidth": attributes.navIconBorderWidthHover, "borderColor": attributes.navIconBorderColorHover}}
								attributeKeys={{"borderType": "navIconBorderTypeHover", "borderWidth": "navIconBorderWidthHover", "borderColor": "navIconBorderColorHover"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.navIconShadowHover}
								attributesKey="navIconShadowHover"
								setAttributes={setAttributes}
								reset={defaults.navIconShadowHover.default.color !== attributes.navIconShadowHover.color}
								onReset={() => setAttributes({navIconShadowHover: defaults.navIconShadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}

				<PanelBodySettings title={__("Content", 'htmega-addons')}>
					<ColorControl
						label="Background Color"
						color={attributes.navBodyBgColor}
						gradient={attributes.navBodyBgGradient || true}
						onChangeColor={(color) => setAttributes({ 
							navBodyBgColor: color,
							navBodyBgGradient: defaults.navBodyBgGradient.default
						})}
						onChangeGradient={(gradient) => setAttributes({ 
							navBodyBgColor: defaults.navBodyBgColor.default,
							navBodyBgGradient: gradient
						})}
						reset={
							defaults.navBodyBgColor.default !== attributes.navBodyBgColor
							|| defaults.navBodyBgGradient.default !== attributes.navBodyBgGradient
						}
						onReset={() => setAttributes({
							navBodyBgColor: defaults.navBodyBgColor.default,
							navBodyBgGradient: defaults.navBodyBgGradient.default
						})}
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.navBodyPadding }
						attributesKey={ 'navBodyPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.navBodyMargin }
						attributesKey={ 'navBodyMargin' }
						setAttributes={ setAttributes }
					/>
					<BorderControl
						values={{"borderType": attributes.navBodyBorderType, "borderWidth": attributes.navBodyBorderWidth, "borderColor": attributes.navBodyBorderColor}}
						attributeKeys={{"borderType": "navBodyBorderType", "borderWidth": "navBodyBorderWidth", "borderColor": "navBodyBorderColor"}}
						setAttributes={setAttributes}
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.navBodyBorderRadius }
						attributesKey={ 'navBodyBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<ShadowControl
						value={attributes.navBodyShadow}
						attributesKey="navBodyShadow"
						setAttributes={setAttributes}
						reset={defaults.navBodyShadow.default.color !== attributes.navBodyShadow.color}
						onReset={() => setAttributes({navBodyShadow: defaults.navBodyShadow.default})}
					/>
				</PanelBodySettings>

			</InspectorStyleControls>

		</Fragment>
	);

}

export default Inspector;
