import defaultImage from '@assets/images/team.jpg'
import previewImage from '@assets/images/preview/team.png'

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
const Edit = (props) => {
	const {className, attributes, setAttributes, clientId} = props;
	const {blockUniqId, teamStyle, showBio, newTab, noFollow, nameTag, image, name, designation, bio, socials} = attributes;
	setAttributes({ blockUniqId: clientId })
	
	if(attributes.preview) {
		return <img src={previewImage} alt='Team' width='100%' />
	}

	/**
	 * Class Control
	 */
	const rowClasses = classnames(
		className,
		`htmega-block-${blockUniqId}`,
		'htmega-team',
		`htmega-team-${teamStyle}`
	);

	/**
	 * Team Style Control
	 */
	const Team = styled.div``;
	const TeamThumbnail = styled.div``;
	const TeamContent = styled.div``;
	const TeamName = styled.h2``;
	const TeamDesignation = styled.span``;
	const TeamBio = styled.p``;
	const Social = styled.ul``;

	const teamImage = {
		src: image?.url || defaultImage,
		width: image?.width || 370,
		height: image?.height || 450
	}

	const allCss = cssCreator(attributes, props.name, attributes.blockUniqId, true);
	return (
		<Fragment>
			<Inspector attributes={attributes} setAttributes={setAttributes} />
			<Team className={rowClasses}>
				<TeamThumbnail className='htmega-team-thumbnail'>
					<img {...teamImage} />
				</TeamThumbnail>
				<TeamContent className='htmega-team-content'>
					<div className='htmega-team-content-inner'>
						<TeamName className='htmega-team-name' as={nameTag}>{name}</TeamName>
						{designation && <TeamDesignation className='htmega-team-designation'>{designation}</TeamDesignation>}
						{showBio && <TeamBio className='htmega-team-bio'>{bio}</TeamBio>}
					</div>
					<Social className='htmega-team-social'>
						{socials?.map(social => <li><a target={newTab ? '_blank' : ''} rel={noFollow ? 'nofollow' : ''} aria-label={social?.label}><span className={social?.icon}></span></a></li>)}
					</Social>
				</TeamContent>
			</Team>
			<style>
				{allCss}
			</style>
		</Fragment>
	);
}
export default Edit;