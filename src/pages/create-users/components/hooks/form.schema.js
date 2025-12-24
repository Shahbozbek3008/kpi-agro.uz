import * as yup from "yup";
import { COMPANY, FULLNAME, POSITION, PASSWORD, USERNAME } from "./constants";

export const formSchema = yup.object().shape({
  [PASSWORD]: yup.string().notRequired(),
  [COMPANY]: yup.string().required(),
  [FULLNAME]: yup.string().required(),
  [USERNAME]: yup.string().required(),
  [POSITION]: yup.string().required(),
});
