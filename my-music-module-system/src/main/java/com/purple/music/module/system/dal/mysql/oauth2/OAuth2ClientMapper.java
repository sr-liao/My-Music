package com.purple.music.module.system.dal.mysql.oauth2;

import com.purple.music.framework.common.pojo.PageResult;
import com.purple.music.framework.mybatis.core.mapper.BaseMapperX;
import com.purple.music.framework.mybatis.core.query.LambdaQueryWrapperX;
import com.purple.music.module.system.controller.admin.oauth2.vo.client.OAuth2ClientPageReqVO;
import com.purple.music.module.system.dal.dataobject.oauth2.OAuth2ClientDO;
import org.apache.ibatis.annotations.Mapper;


/**
 * OAuth2 客户端 Mapper
 *
 * @author 芋道源码
 */
@Mapper
public interface OAuth2ClientMapper extends BaseMapperX<OAuth2ClientDO> {

    default PageResult<OAuth2ClientDO> selectPage(OAuth2ClientPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<OAuth2ClientDO>()
                .likeIfPresent(OAuth2ClientDO::getName, reqVO.getName())
                .eqIfPresent(OAuth2ClientDO::getStatus, reqVO.getStatus())
                .orderByDesc(OAuth2ClientDO::getId));
    }

    default OAuth2ClientDO selectByClientId(String clientId) {
        return selectOne(OAuth2ClientDO::getClientId, clientId);
    }

}
