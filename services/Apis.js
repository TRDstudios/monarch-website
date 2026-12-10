import {axiosInstance, axiosInstance2, axiosInstance3} from '../utils/axios';

export const contactapi  = async (payload) => {
    const res = await axiosInstance2.post('api/admin/addStorefrontEnquiryLead', payload);
    return res.data;
};

export const brochureContactapi = async (payload) => {
    const res = await fetch('/api/brochure-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
        const error = new Error(data?.message || 'Unable to submit brochure request');
        error.response = { data };
        throw error;
    }
    return data;
};

export const projectListAPI  = async (payload) => {
    const res = await axiosInstance2.get('api/storefront/getAllPagesWithSections', {params: payload});
    return res.data;
};

export const HomePageAPI  = async (payload) => {
    const res = await axiosInstance3.get('cms/api/home/getHomeSections');
    return res.data;
};

export const teamListAPI  = async (payload) => {
    const res = await axiosInstance2.get('api/storefront/getAboutusWithSections', {params: payload});
    return res.data;
};

export const blogListAPI  = async (payload) => {
    const res = await axiosInstance2.get('api/storefront/getAllBlogs', {params: payload});
    return res.data;
};


export const blogByIDAPI  = async (id) => {
    const res = await axiosInstance2.get(`api/post/getBlogsById/${id}`);
    return res.data;
};