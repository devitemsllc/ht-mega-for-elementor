/**
 * Internal dependencies
 */
import Inspector from './inspector';
import {cssCreator} from '@utils/css-creator';
/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';
import classnames from 'classnames';
/**
 * External dependencies
 */
import styled from "styled-components";

/**
 * Block edit function
 */
const Edit = ({name, className, attributes, setAttributes, clientId}) => {
	const {blockUniqId, label, style, effect, size, icon, iconPosition} = attributes;
	setAttributes({ blockUniqId: clientId })

	/**
	 * Class Control
	 */
	const rowClasses = classnames(
		className,
		`htmega-block-${blockUniqId}`,
		'htmega-button',
		`htmega-button-${style}`,
		size && size !== '' && `htmega-button-${size}`,
		effect && effect !== '' && `htmega-button-${effect}`
	);

	/**
	 * Button Style Control
	 */
	const Button = styled.div``;
	
	const link = attributes.link || '#',
		target = attributes.newTab ? '_blank' : '',
		rel = attributes.noFollow ? 'nofollow' : '';

	const allCss = cssCreator(attributes, name, attributes.blockUniqId, true);
	return (
		<Fragment>
			<Inspector attributes={attributes} setAttributes={setAttributes} />
			<Button className={rowClasses} href={link} target={target} rel={rel} >
				{(iconPosition === 'left' || iconPosition === '') && icon && icon !== '' && <span className={icon}></span>}
				{label}
				{iconPosition === 'right' && icon && icon !== '' && <span className={icon}></span>}
			</Button>
			<style>
				{allCss}
			</style>
		</Fragment>
	);
}
export default Edit;