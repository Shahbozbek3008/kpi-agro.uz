import * as yup from "yup";

export const formSchema = yup.object().shape({
  kpiData: yup.array().of(
    yup.object().shape({
      name: yup.string().required("Kiriting!!!"),
      unit: yup.string().required("Kiriting!!!"),
      deadline: yup.string().required("Kiriting!!!"),
      plan: yup.string().required("Kiriting!!!"),
      weight: yup.string().required("Kiriting!!!"),
      description: yup.string().notRequired(),
      performers: yup.array().notRequired(),
      subs: yup.array().of(
        yup.object().shape({
          name: yup.string().required("Kiriting!!!"),
          unit: yup.string().required("Kiriting!!!"),
          deadline: yup.string().required("Kiriting!!!"),
          plan: yup.string().required("Kiriting!!!"),
          weight: yup.string().required("Kiriting!!!"),
          description: yup.string().notRequired(),
          performers: yup.array().notRequired(),
        })
      ),
    })
  ),
});
