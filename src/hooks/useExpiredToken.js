import dayjs from 'dayjs';
import jwt_decode from 'jwt-decode';

export const useExpiredToken = () => {
  const tokens = JSON.parse(localStorage.getItem('tokens'));
  const jwt_access = jwt_decode(tokens?.access);
  const jwt_refresh = jwt_decode(tokens?.refresh);
  const isExpiredDay = dayjs.unix(jwt_access.exp).diff(dayjs());
  const isExpiredWeek = dayjs.unix(jwt_refresh.exp).add(7, 'day').diff(dayjs());

  return { isExpiredDay, isExpiredWeek };
};
