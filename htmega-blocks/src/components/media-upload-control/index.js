/**
 * WordPress dependencies
 */
 import { __ } from '@wordpress/i18n';
 import { Button, Spinner, BaseControl } from '@wordpress/components';
 import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
 import { compose } from '@wordpress/compose';
 import { withSelect } from '@wordpress/data';

 /**
  * Internal dependencies
  */
  import { useControlUpdate } from "../../hooks/useControlUpdate";
 
 /**
  * MediaUploadControl controls
  */
 const MediaUploadControl = ( props ) => {
     
    const { uploadImage } = props;
 
    const ALLOWED_MEDIA_TYPES = typeof props.allowedTypes === 'undefined' ? [ 'image','png' ] : props.allowedTypes;
    const instructions = typeof props.instructions === 'undefined' ? <p>{ __('You need permission to upload media.', 'htmega-addons') }</p> : <p>{ props.instructions }</p>;

    const [ _value, _onChange ] = useControlUpdate( props.attribute, props.valueCallback, props.changeCallback );
    const title = typeof props.title === 'undefined' ? '' : props.title;
    const ImageData = typeof props.ImageData === 'undefined' ? _value : props.ImageData;
	const onChange = typeof props.onChange === 'undefined' ? _onChange : props.onChange;

    // Manage On Select Image
    const onUpdateImage = ( newImage ) => {
        const newImageData = { ...ImageData };
        newImageData.id = newImage.id;
        newImageData.url = newImage.url;
        newImageData.width = newImage.width;
        newImageData.height = newImage.height;
        onChange( newImageData );
    };

    // Manage On Remove Image
    const onRemoveImage = () => {
        const newImageData = { ...ImageData };
        newImageData.id = undefined;
        newImageData.url = undefined;
        newImageData.width = undefined;
        newImageData.height = undefined;
        onChange( newImageData );
    };
    return (
        <BaseControl label={title}>
            <div className='htmega-media-control'>
                <MediaUploadCheck fallback={ instructions }>
                    <MediaUpload
                        title={ title }
                        onSelect={ onUpdateImage }
                        allowedTypes={ ALLOWED_MEDIA_TYPES }
                        value={ ImageData?.id }
                        render={ ( { open } ) => (
                            <Button
                                className={ ! ImageData?.id ? 'editor-post-featured-image__toggle' : 'editor-post-featured-image__preview' }
                                onClick={ open }
                            >
                                { ! ImageData?.id && ( __( 'Set ', 'htmega-addon' ) + title ) }
                                { !! ImageData?.id && ! uploadImage && <Spinner /> }
                                { !! ImageData?.id && uploadImage &&
                                    <img src={ uploadImage.source_url } alt={ title } />
                                }
                            </Button>
                        ) }
                    />
                </MediaUploadCheck>
                { !! ImageData?.id &&
                    <MediaUploadCheck>
                        <Button className='htmega-media-control-remove' onClick={ onRemoveImage } isDestructive>
                            {__( 'Remove Image', 'htmega-addon' )}
                        </Button>
                    </MediaUploadCheck>
                }
            </div>
        </BaseControl>
    );
}

MediaUploadControl.defaultProps = {
    attribute:'',
    allowedTypes: [ 'image','png' ],
    instructions: undefined,
	onChange: undefined,
}

export default compose(
    withSelect( ( select, props ) => {
        const { getMedia } = select( 'core' );
        const { ImageData } = props; 
        return {
            uploadImage: ImageData?.id ? getMedia( ImageData?.id ) : null,
        };
    } ),
)( MediaUploadControl );