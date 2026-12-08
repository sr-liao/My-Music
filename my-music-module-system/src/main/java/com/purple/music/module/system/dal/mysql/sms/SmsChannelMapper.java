package com.purple.music.module.system.dal.mysql.sms;

import com.purple.music.framework.common.pojo.PageResult;
import com.purple.music.framework.mybatis.core.mapper.BaseMapperX;
import com.purple.music.framework.mybatis.core.query.LambdaQueryWrapperX;
import com.purple.music.module.system.controller.admin.sms.vo.channel.SmsChannelPageReqVO;
import com.purple.music.module.system.dal.dataobject.sms.SmsChannelDO;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface SmsChannelMapper extends BaseMapperX<SmsChannelDO> {

    default PageResult<SmsChannelDO> selectPage(SmsChannelPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<SmsChannelDO>()
                .likeIfPresent(SmsChannelDO::getSignature, reqVO.getSignature())
                .eqIfPresent(SmsChannelDO::getStatus, reqVO.getStatus())
                .betweenIfPresent(SmsChannelDO::getCreateTime, reqVO.getCreateTime())
                .orderByDesc(SmsChannelDO::getId));
    }

    default SmsChannelDO selectByCode(String code) {
        return selectOne(SmsChannelDO::getCode, code);
    }

}
