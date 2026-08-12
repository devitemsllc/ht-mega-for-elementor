import { __ } from '@wordpress/i18n';
import { Button, Popover, Flex, FlexItem, BaseControl, ColorPicker, GradientPicker } from '@wordpress/components';
import { useState, useEffect, } from '@wordpress/element';

/**
 * BackgroundControl Component
 * @param {object} props - The component props.
 * @param {string} props.id - An unique ID.
 * @param {string} props.color - Background Color Value.
 * @param {string} props.gradient - Background Gradient Value.
 * @param {function} props.onChangeColor - on Color Change Function.
 * @param {function} props.onChangeGradient - on Gradient Change Function.
 * @param {boolean} props.reset - True to show reset button (reset value can be set conditionally).
 * @param {function} props.onReset - Value on Reset Function.
 */
const BackgroundControl = ({id, color, gradient, onChangeColor, onChangeGradient, reset, onReset}) => {
    const [popoverBGVisible, setPopoverBGVisible] = useState(false);
    const [popoverGradientVisible, setPopoverGradientVisible] = useState(false);
    const [ popoverAnchor, setPopoverAnchor ] = useState();
    const uniqueId = id.toLowerCase().split(' ').join('-');

    useEffect(() => {
        function handlePopoverClose(event) {
            if (
                popoverBGVisible && 
                !event.target.closest('.htmega-popover-control-wrapper') && 
                !event.target.classList.contains(`bg-${uniqueId}`) && 
                !event.target.closest(`.bg-${uniqueId}`)
            ) {
                setPopoverBGVisible(false);
            }
            if (
                popoverGradientVisible && 
                !event.target.closest('.htmega-popover-control-wrapper') && 
                !event.target.classList.contains(`gradient-${uniqueId}`) && 
                !event.target.closest(`.gradient-${uniqueId}`)
            ) {
                setPopoverGradientVisible(false);
            }
        }
        document.addEventListener('click', handlePopoverClose);
        return () => {
            document.removeEventListener('click', handlePopoverClose);
        };
    }, [popoverBGVisible, popoverGradientVisible]);
    
    return (
        <BaseControl className='htmega-popover-control'>
            <Flex align='center' justify="space-between" ref={setPopoverAnchor}>
                <FlexItem>
                    <label className='htmega-component-label'>{__('Background Color', 'htmega-addons')}</label>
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
                        className={`htmega-popover-toggle htmega-popover-toggle-color bg-${uniqueId} ${uniqueId}`}
                        label={__('Classic', 'htmega-addons')}
                        onClick={() => setPopoverBGVisible(!popoverBGVisible)}
                        style={{'--color': color}}
                    />
                    <Button 
                        className={`htmega-popover-toggle htmega-popover-toggle-gradient gradient-${uniqueId} ${uniqueId}`}
                        label={__('Gradient', 'htmega-addons')}
                        onClick={() => setPopoverGradientVisible(!popoverGradientVisible)}
                        style={{'--gradient': gradient}}
                    />
                    {popoverBGVisible && (
                        <Popover
                            anchor={ popoverAnchor }
                            placement='bottom-end'
                            className='htmega-popover-control-wrapper'
                            offset={3}
                            focusOnMount='container'
                        >
                            <ColorPicker
                                defaultValue={ color }
                                onChange={onChangeColor}
                                enableAlpha={true}
                            />
                        </Popover>
                    )}
                    {popoverGradientVisible && (
                        <Popover
                            anchor={ popoverAnchor }
                            placement='bottom-end'
                            className={`htmega-popover-control-wrapper ${uniqueId}`}
                            offset={3}
                            focusOnMount='container'
                        >
                            <GradientPicker value={ gradient } onChange={onChangeGradient} />
                        </Popover>
                    )}
                </FlexItem>
            </Flex>
        </BaseControl>
    );
}

export default BackgroundControl;