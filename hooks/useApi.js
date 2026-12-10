"use client";

import { useMutation, useQuery } from '@tanstack/react-query';
import { contactapi, brochureContactapi, projectListAPI, HomePageAPI, teamListAPI, blogListAPI, blogByIDAPI } from '../services/Apis';
import toast from 'react-hot-toast';

export default function useApi() {
    const submitForm = useMutation({
        mutationFn: contactapi,

    });
const postContact = useMutation({
  mutationFn: (formData) => contactapi(formData),

  onSuccess: (data) => {
    toast.success(data?.message || "Success", {
      autoClose: 2000,
    });
  },

  onError: (error) => {
    toast.error(
      error?.response?.data?.message || "Something went wrong",
      {
        autoClose: 2000,
      }
    );
    console.error("failed", error);
  },
});
const postBrochureContact = useMutation({
  mutationFn: brochureContactapi,
  onSuccess: (data) => {
    toast.success(data?.message || "Success", { autoClose: 2000 });
  },
  onError: (error) => {
    toast.error(error?.response?.data?.message || "Something went wrong", { autoClose: 2000 });
    console.error("Brochure submission failed", error);
  },
});
    const useProjectList = () => {

        return useQuery({
            queryKey: ["projectlist"],
            queryFn: () => projectListAPI(),
            gcTime: Infinity,
            refetchOnMount: false,
            staleTime: 0,
        });
    };

    const useTeamList = () => {
        return useQuery({
            queryKey: ["teamList"],
            queryFn: () => teamListAPI(),
            gcTime: Infinity,
            refetchOnMount: false,
            staleTime: 0,
        });
    };
    const useHomePage = () => {

        return useQuery({
            queryKey: ["homePage"],
            queryFn: () => HomePageAPI(),
            gcTime: Infinity,
            refetchOnMount: false,
            staleTime: 0,
        });
    };

    const useBlogList = (post_type) => {

        return useQuery({
            queryKey: ["blogList", { post_type: post_type }],
            queryFn: () => blogListAPI({ post_type: post_type }),
            gcTime: Infinity,
            refetchOnMount: false,
            staleTime: 0,
        });
    };

    const useBlogById = (id) => {

        return useQuery({
            queryKey: ["blogById"],
            queryFn: () => blogByIDAPI(id),
            gcTime: Infinity,
            refetchOnMount: true,
            staleTime: 0,
        });
    };
    return {
        submitForm: submitForm,
        postContact: postContact,
        postBrochureContact: postBrochureContact,
        getProjectList: useProjectList,
        getHomePage: useHomePage,
        getTeamList: useTeamList,
        getBlogList: useBlogList,
        getBlogById: useBlogById,
    }
}
