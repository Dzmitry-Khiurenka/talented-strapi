import type { Schema, Struct } from '@strapi/strapi';

export interface ContentRoadmapItems extends Struct.ComponentSchema {
  collectionName: 'components_content_roadmap_items';
  info: {
    displayName: 'Roadmap items';
  };
  attributes: {
    date: Schema.Attribute.Date;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    text: Schema.Attribute.Blocks;
    title: Schema.Attribute.String;
  };
}

export interface SeoSeo extends Struct.ComponentSchema {
  collectionName: 'components_seo_seos';
  info: {
    displayName: 'SEO';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'content.roadmap-items': ContentRoadmapItems;
      'seo.seo': SeoSeo;
    }
  }
}
