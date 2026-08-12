import edit from './edit';
import metadata from './block.json';

const { name, category, example, attributes } = metadata;

const settings = {
    title: metadata.title,
    description: metadata.description,
    icon: 'admin-post',
    keywords: metadata.keywords,
    example,
    attributes,
    edit,
    save: () => null,
};

export { name, category, metadata, settings };
