import { __ } from '@wordpress/i18n';
import { Button, Popover, Flex, FlexItem, BaseControl } from '@wordpress/components';
import { useState, useEffect } from '@wordpress/element';

/**
 * PopoverControl Component
 * @param {object} props - The component props.
 * @param {string} props.icon - Icon name (use dashicon).
 * @param {number} props.iconSize - Icon Size.
 * @param {string} props.label - Label.
 * @param {string} props.alt - Alt text for button.
 * @param {string} props.text - Text for button.
 * @param {string} props.justify
 */
export const PopoverControl = ({icon, label, alt, text, iconSize = 24, reset, onReset, justify = 'space-between', children}) => {
    const [popoverVisible, setPopoverVisible] = useState(false);
    const [ popoverAnchor, setPopoverAnchor ] = useState();
    const uniqueId = label.toLowerCase().replace( /[^a-z0-9]+/g, '-' ).replace( /^-|-$/g, '' );
    const altText = alt ? alt : label;

    useEffect(() => {
        function handlePopoverClose(event) {
            if (
                popoverVisible && 
                !event.target.closest('.htmega-popover-control-wrapper') &&
                !event.target.classList.contains(uniqueId) && 
                !event.target.closest(`.${uniqueId}`)
            ) {
                setPopoverVisible(false);
            }
        }
        document.addEventListener('click', handlePopoverClose);
        return () => {
            document.removeEventListener('click', handlePopoverClose);
        };
    }, [popoverVisible]);
    
    return (
        <BaseControl className='htmega-popover-control'>
            <Flex align='center' justify={justify} ref={setPopoverAnchor}>
                <FlexItem>
                    <label className='htmega-component-label'>{label}</label>
                </FlexItem>
                <FlexItem display='flex' className="htmega-button-group">
                    {reset && <Button 
                        className={`htmega-popover-toggle htmega-popover-toggle-reset`}
                        icon='image-rotate'
                        label={__('Reset to Default', 'htmega-addons')}
                        iconSize={12}
                        onClick={onReset}
                    />}
                    <Button 
                        className={`htmega-popover-toggle ${icon ? 'htmega-popover-toggle-icon' : ''} ${uniqueId}`}
                        icon={icon}
                        label={altText}
                        text={text}
                        iconSize={iconSize}
                        onClick={() => setPopoverVisible(!popoverVisible)}
                    />
                    {popoverVisible && (
                        <Popover
                            anchor={ popoverAnchor }
                            placement='bottom-end'
                            className={`htmega-popover-control-wrapper`}
                            offset={3}
                            focusOnMount='container'
                        >
                            {children}
                        </Popover>
                    )}
                </FlexItem>
            </Flex>
        </BaseControl>
    );
}

/**
 * PopoverIconControl Component
 * @param {object} props - The component props.
 * @param {string} props.icon - Icon name (use dashicon).
 * @param {string} props.label - Label.
 * @param {string} props.alt - Alt text for button.
 * @param {string} props.text - Text for button.
 * @param {string} props.justify
 */
export const PopoverIconControl = ({icon, label, alt, text, reset, onReset, justify = 'space-between', children}) => {
    const [popoverVisible, setPopoverVisible] = useState(false);
    const [ popoverAnchor, setPopoverAnchor ] = useState();
    const uniqueId = label.toLowerCase().replace( /[^a-z0-9]+/g, '-' ).replace( /^-|-$/g, '' );
    const altText = alt ? alt : label;

    useEffect(() => {
        function handlePopoverClose(event) {
            if (
                popoverVisible && 
                !event.target.closest('.htmega-popover-control-wrapper') &&
                !event.target.classList.contains(uniqueId) && 
                !event.target.closest(`.${uniqueId}`)
            ) {
                setPopoverVisible(false);
            }
        }
        document.addEventListener('click', handlePopoverClose);
        return () => {
            document.removeEventListener('click', handlePopoverClose);
        };
    }, [popoverVisible]);
    
    return (
        <BaseControl className='htmega-popover-control'>
            <Flex align='center' justify={justify} ref={setPopoverAnchor}>
                <FlexItem>
                    <label className='htmega-component-label'>{label}</label>
                </FlexItem>
                <FlexItem display='flex' className="htmega-button-group">
                    {reset && <Button 
                        className={`htmega-popover-toggle htmega-popover-toggle-reset`}
                        icon='image-rotate'
                        label={__('Reset to Default', 'htmega-addons')}
                        iconSize={12}
                        onClick={onReset}
                    />}
                    <Button 
                        className={`htmega-popover-toggle ${icon ? 'htmega-popover-toggle-icon' : ''} ${uniqueId}`}
                        label={altText}
                        text={text}
                        onClick={() => setPopoverVisible(!popoverVisible)}
                        style={{width: '27px', height: '27px', fontSize: '15px'}}
                    >
                        <i className={icon}></i>
                    </Button>
                    {popoverVisible && (
                        <Popover
                            anchor={ popoverAnchor }
                            placement='bottom-end'
                            className={`htmega-popover-control-wrapper`}
                            offset={3}
                            focusOnMount='container'
                        >
                            {children}
                        </Popover>
                    )}
                </FlexItem>
            </Flex>
        </BaseControl>
    );
}