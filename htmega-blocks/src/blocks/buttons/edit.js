import previewImage from '@assets/images/preview/buttons.png';

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';
import { Button } from '@wordpress/components';
import classnames from 'classnames';
import { useDispatch, select } from '@wordpress/data';
import { createBlock } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';
import { plus } from '@wordpress/icons';

/**
 * External dependencies
 */
import styled from "styled-components";

/**
 * Internal dependencies
 */
import Inspector from './inspector';
import { 
	HtmegaGenerateCss
} from '@utils/helper-functions';



/**
 * Block edit function
 */
const Edit = ( props ) => {
	const { className, attributes, setAttributes, clientId } = props;
	setAttributes( { blockUniqId: clientId } )

	if(attributes.preview) {
		return <img src={previewImage} alt='Buttons' width='100%' />
	}

	const { insertBlock } = useDispatch( 'core/block-editor' );
	const {
		getBlockHierarchyRootClientId,
		getSelectedBlockClientId,
		isSelected
	} = select( 'core/block-editor' );
	const rootClientId = getBlockHierarchyRootClientId( clientId );
	const selectedRootClientId = getBlockHierarchyRootClientId( getSelectedBlockClientId() );
	const isBlockSelected = isSelected || rootClientId === selectedRootClientId;

	const handleAddNewButton = ( ) => {
		const newButton = createBlock( 'htmega/button' );
		insertBlock( newButton, undefined, clientId ) ;
	};

	/**
	 * Class & Styles
	 */
	const buttonClasses = classnames(
		className,
		`htmega-block-${attributes.blockUniqId}`,
		'htmega-buttons',
		attributes.fullWidth && `htmega-buttons-full-width`,
		attributes.stackBreakPoint && attributes.stackBreakPoint !== '' && `htmega-buttons-stack-${attributes.stackBreakPoint}`,
		attributes.alignment && attributes.alignment !== '' && `htmega-buttons-${attributes.alignment}`,
	);
	const Buttons = styled.div`
		flex-direction: column;
		& .block-editor-inner-blocks {
			& .block-editor-block-list__layout {
				display: flex;
				flex-wrap: wrap;
				${HtmegaGenerateCss(attributes.alignment, 'justify-content')}
				${HtmegaGenerateCss(attributes.gap, 'gap', 'px')}
				& [data-type="htmega/button"] {
					margin: 0;
					${attributes.alignment && HtmegaGenerateCss(attributes.alignment, 'align-items')}
					${attributes.fullWidth && HtmegaGenerateCss('1 0', 'flex')}
				}
			}
		}
		&.htmega-buttons {
			&-stack-desktop {
				& .block-editor-inner-blocks {
					& .block-editor-block-list__layout {
						flex-direction: column;
						&.htmega-buttons {
							&-flex-start {
								align-items: flex-start;
							}
							&-center {
								align-items: center;
							}
							&-flex-end {
								align-items: flex-end;
							}
						}
					}
				}
			}
			&-stack-tablet {
				& .block-editor-inner-blocks {
					& .block-editor-block-list__layout {
						@media (max-width: 1024px) {
							flex-direction: column;
							&.htmega-buttons {
								&-flex-start {
									align-items: flex-start;
								}
								&-center {
									align-items: center;
								}
								&-flex-end {
									align-items: flex-end;
								}
							}
						}
					}
				}
			}
			&-stack-mobile {
				& .block-editor-inner-blocks {
					& .block-editor-block-list__layout {
						@media (max-width: 767px) {
							flex-direction: column;
							&.htmega-buttons {
								&-flex-start {
									align-items: flex-start;
								}
								&-center {
									align-items: center;
								}
								&-flex-end {
									align-items: flex-end;
								}
							}
						}
					}
				}
			}
		}
	`;
	const AccordionAppend = styled.div`
		display: block;
		margin-top: 10px;
		& .button-block-append {
			display: flex;
			border: 1px solid #1e1e1e;
			color: #1e1e1e;
			padding: 10px 30px !important;
			justify-content: center;
			align-items: center;
			height: auto;
			width: 100%;
			border-radius: 3px;
		}
	`;

	return (
		<Fragment>

			{isBlockSelected && (<Inspector { ...props } />)}

			<Buttons className={ buttonClasses }>

				<InnerBlocks
					allowedBlocks={ ['htmega/button'] }
					template={[
						['htmega/button']
					]}
					renderAppender={ InnerBlocks.ButtonBlockAppender }
				/>

				{isBlockSelected && (
					<AccordionAppend>
						<Button
							className="button-block-append"
							onMouseDown={ handleAddNewButton }
							icon={ plus }
						>
						</Button>
					</AccordionAppend>
				)}

			</Buttons>

		</Fragment>
	);
}
export default Edit;