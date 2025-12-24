import * as yup from "yup";

export const formSchema = yup.object().shape({
  username: yup.string().required(),
  password: yup.string().min(3).max(32).required(),
});
